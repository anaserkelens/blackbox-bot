const { fetchGuildChannel } = require('./channels');
const fs = require('node:fs/promises');
const path = require('node:path');

const { ChannelType, OverwriteType, PermissionFlagsBits } = require('discord.js');
const { recordActivity } = require('./activityFeed');
const { loadProtectionStore } = require('./beanProtection');
const { buildRoomPanel, closedRoomPanel, getRoomAccess, updateRoomDM } = require('./tempVoicePanel');

const defaultTempVoicePath = path.join(__dirname, '..', 'data', 'temporary-voice.json');
const roomTimers = new Map();
const creationLocks = new Set();
const pendingChanges = new Set();
const guestPermissions = ['ViewChannel', 'Connect'];
const stateCache = new Map();
let stateQueue = Promise.resolve();

function createDefaultState(config) {
  return {
    version: 1,
    settings: {
      enabled: true,
      triggerChannelId: config.channels.tempVoiceTrigger,
      emptyDelaySeconds: 10,
    },
    channels: [],
  };
}

function getTempVoiceStorageInfo(config) {
  if (config.dashboard.tempVoicePath) {
    return {
      filePath: config.dashboard.tempVoicePath,
      persistent: config.dashboard.guildStoragePersistence?.tempVoicePath ?? true,
      source: 'TEMP_VOICE_PATH',
    };
  }

  if (config.dashboard.railwayVolumeMountPath) {
    return {
      filePath: path.join(config.dashboard.railwayVolumeMountPath, 'temporary-voice.json'),
      persistent: true,
      source: 'RAILWAY_VOLUME_MOUNT_PATH',
    };
  }

  if (config.dashboard.savedMessagesPath) {
    return {
      filePath: path.join(path.dirname(config.dashboard.savedMessagesPath), 'temporary-voice.json'),
      persistent: true,
      source: 'DASHBOARD_SAVED_MESSAGES_PATH directory',
    };
  }

  return {
    filePath: defaultTempVoicePath,
    persistent: false,
    source: 'app filesystem',
  };
}

async function initializeTempVoiceRooms(client, config) {
  const storage = getTempVoiceStorageInfo(config);
  const storageMissing = await fs.access(storage.filePath)
    .then(() => false)
    .catch(() => true);
  const state = await loadState(config);
  config.channels.tempVoiceTrigger = state.settings.triggerChannelId;
  if (storageMissing) await mutateState(config, () => {});

  for (const room of [...state.channels]) {
    const channel = await findTrackedChannel(client, room, config);
    if (!channel) {
      if (channel === null) await forgetRoom(client, config, room.channelId);
      continue;
    }

    if (channel.members.size === 0) {
      scheduleRoomDeletion(client, config, room.channelId);
    }
  }

  return state;
}

// Only a confirmed deletion should retire the panel. A transient Discord
// outage or missing access must not orphan a still-active room.
async function findTrackedChannel(client, room, config) {
  if (room.guildId !== config.guildId) return undefined;
  const channel = client.channels.cache.get(room.channelId)
    || await client.channels.fetch(room.channelId).catch((error) => error.code === 10003 ? null : undefined);
  if (channel === null) return null;
  if (channel?.guildId === room.guildId && channel.type === ChannelType.GuildVoice) return channel;
  return undefined;
}

async function forgetRoom(client, config, channelId) {
  cancelRoomDeletion(channelId);
  const removed = await mutateState(config, (state) => {
    const index = state.channels.findIndex((room) => room.channelId === channelId && room.guildId === config.guildId);
    if (index >= 0) return state.channels.splice(index, 1)[0];
  });
  if (removed) await updateRoomDM(client, removed, closedRoomPanel());
  return removed;
}

async function getTempVoiceSettings(config) {
  const state = await loadState(config);
  return { ...state.settings };
}

async function handleTempVoiceStateUpdate(oldState, newState, client, config) {
  const state = await loadState(config);
  const member = newState.member || oldState.member;

  if (!member || member.user.bot || oldState.channelId === newState.channelId) {
    return;
  }

  if (
    (config.dashboard.features?.temporaryVoice ?? state.settings.enabled) &&
    newState.channelId === state.settings.triggerChannelId
  ) {
    await createMemberRoom(member, newState.channel, config);
  }

  if (newState.channelId && isTrackedRoom(state, newState.channelId)) {
    cancelRoomDeletion(newState.channelId);
  }

  if (oldState.channelId && isTrackedRoom(state, oldState.channelId)) {
    const oldChannel = oldState.channel;

    if (!oldChannel || oldChannel.members.size === 0) {
      scheduleRoomDeletion(client, config, oldState.channelId);
    }
  }
}

async function handleTrackedChannelDelete(channel, config) {
  const state = await loadState(config);
  if (!isTrackedRoom(state, channel.id)) return false;
  const trackedRoom = await forgetRoom(channel.client, config, channel.id);
  if (!trackedRoom) return false;
  await recordActivity(config, {
    type: 'voice',
    title: 'Temporary Voice Room Removed',
    summary: `${channel.name || 'A temporary room'} was deleted.`,
    referenceId: `TEMP-VOICE-REMOVED-${channel.id}-${Date.now()}`,
    memberId: trackedRoom.ownerId,
    guildId: trackedRoom.guildId,
    action: 'room-removed',
    metadata: { channelId: channel.id },
  }).catch((error) => console.error('Failed to record temporary voice deletion:', error));
  return true;
}

async function getTempVoiceOverview(client, config) {
  const state = await loadState(config);
  const channels = [];
  for (const room of [...state.channels]) {
    const channel = await findTrackedChannel(client, room, config);

    if (!channel) {
      if (channel === null) await forgetRoom(client, config, room.channelId);
      continue;
    }

    const owner = channel.guild.members.cache.get(room.ownerId)
      || await channel.guild.members.fetch(room.ownerId).catch(() => null);

    const { locked, hidden } = getRoomAccess(channel);
    channels.push({
      channelId: room.channelId,
      guildId: room.guildId,
      ownerId: room.ownerId,
      createdAt: room.createdAt,
      private: locked || hidden,
      locked,
      hidden,
      name: channel.name,
      ownerName: owner?.displayName || owner?.user?.globalName || owner?.user?.username || 'Unknown member',
      memberCount: channel.members.size,
      userLimit: channel.userLimit || 0,
      memberNames: [...channel.members.values()]
        .filter((member) => !member.user.bot)
        .map((member) => member.displayName),
      deleting: roomTimers.has(room.channelId),
    });
  }

  return {
    settings: { ...state.settings },
    channels,
    storage: getTempVoiceStorageInfo(config),
    totals: {
      rooms: channels.length,
      privateRooms: channels.filter((room) => room.private).length,
      members: channels.reduce((total, room) => total + room.memberCount, 0),
    },
  };
}

async function saveTempVoiceSettings(client, config, input) {
  return mutateState(config, async (state) => {
    const source = input && typeof input === 'object' ? input : {};
    const triggerChannelId = String(
      source.triggerChannelId ?? state.settings.triggerChannelId,
    ).trim();

    if (!/^\d{17,20}$/.test(triggerChannelId)) {
      throw new Error('Trigger channel ID must be a valid Discord channel ID.');
    }

    if (client.isReady()) {
      const channel = await fetchGuildChannel(client, triggerChannelId, config.guildId);

      if (!channel || channel.type !== ChannelType.GuildVoice) {
        throw new Error('Trigger channel must be an existing voice channel Bean can access.');
      }
    }

    state.settings = {
      enabled: source.enabled === undefined ? state.settings.enabled : Boolean(source.enabled),
      triggerChannelId,
      emptyDelaySeconds: 10,
    };
    config.channels.tempVoiceTrigger = triggerChannelId;

    return { ...state.settings };
  });
}

async function deleteTempVoiceRoom(client, config, channelId, reason = 'Deleted from the Bean dashboard') {
  const state = await loadState(config);
  const room = state.channels.find((item) => item.guildId === config.guildId && item.channelId === channelId);

  if (!room) {
    return null;
  }

  const channel = await findTrackedChannel(client, room, config);
  if (channel === undefined) throw new Error('Bean could not access that voice room.');
  const { locked, hidden } = channel ? getRoomAccess(channel) : {};

  if (channel) {
    await channel.delete(reason);
  }

  await forgetRoom(client, config, channelId);
  return { channelId, guildId: room.guildId, ownerId: room.ownerId, createdAt: room.createdAt, private: Boolean(locked || hidden) };
}

async function getOwnedRoom(client, config, guildId, userId, channelId) {
  if (guildId !== config.guildId) return { status: 'not_tracked' };
  const state = await loadState(config);
  const room = state.channels.find((item) => item.guildId === guildId && item.channelId === channelId);
  if (!room) return { status: 'not_tracked' };
  if (room.ownerId !== userId) return { status: 'not_owner' };
  const guild = client.guilds.cache.get(guildId);
  if (guild?.voiceStates.cache.get(userId)?.channelId !== channelId) return { status: 'disconnected' };
  const channel = await findTrackedChannel(client, room, config);
  if (!channel) return { status: 'unavailable' };
  return { status: 'ready', room, channel };
}

async function changeRoomAccess(config, room, channel, action) {
  const permission = ['lock', 'unlock'].includes(action) ? 'Connect' : 'ViewChannel';
  const deny = action === 'lock' || action === 'hide';
  const everyone = channel.guild.roles.everyone;
  const current = channel.permissionOverwrites.cache.get(everyone.id);
  const bit = PermissionFlagsBits[permission];
  if (deny === (current?.deny.has(bit) ?? false)) return { status: 'ready', room, channel };
  if (!deny && !Object.hasOwn(room.restore, permission)) return { status: 'restricted' };

  const reason = `Temporary room ${action} by ${room.ownerId}`;
  if (deny) {
    // Bean must still be able to restore access and clean up the room.
    const bot = channel.guild.members.me;
    if (!bot) return { status: 'unavailable' };
    const botAllow = channel.permissionOverwrites.cache.get(bot.id)?.allow;
    if (!botAllow?.has(bit)) {
      await channel.permissionOverwrites.edit(bot, { [permission]: true }, { reason });
    }
  }

  if (channel.guild.voiceStates.cache.get(room.ownerId)?.channelId !== room.channelId) {
    return { status: 'disconnected' };
  }
  await channel.permissionOverwrites.edit(everyone, {
    [permission]: deny ? false : room.restore[permission],
  }, { reason });
  // Only restore the exact permission Bean changed, including inherited null.
  await mutateState(config, () => {
    if (deny) room.restore[permission] = current?.allow.has(bit) ? true : null;
    else delete room.restore[permission];
  });
  return { status: 'updated', room, channel: await channel.fetch(true) };
}

function guestId(value) {
  const match = /^(?:<@!?(\d{17,20})>|(\d{17,20}))$/.exec(String(value ?? '').trim());
  if (!match) return null;
  const id = match[1] || match[2];
  return id[0] !== '0' && BigInt(id) <= 18446744073709551615n ? id : null;
}

// Restore only the access the guest would have had without Bean's room lock.
// In particular, a member-level allow must not override a server or role denial.
function guestOverrides(room, channel, member) {
  const { everyone, member: personal, roles } = channel.overwritesFor(member);
  const grant = [];
  for (const key of guestPermissions) {
    const bit = PermissionFlagsBits[key];
    if (personal?.deny.has(bit, false)) return null;
    if (personal?.allow.has(bit, false) || roles.some((role) => role.allow.has(bit, false))) continue;
    if (roles.some((role) => role.deny.has(bit, false))) return null;
    const denied = everyone?.deny.has(bit, false);
    if (denied && !Object.hasOwn(room.restore, key)) return null;
    const allowed = denied ? room.restore[key] : everyone?.allow.has(bit, false);
    if (!allowed && !member.permissions.has(bit)) return null;
    grant.push(key);
  }
  return grant;
}

async function changeGuestAccess(config, room, channel, action, value) {
  const id = guestId(value);
  if (!id) return { status: 'invalid_guest' };
  if (id === room.ownerId) return { status: 'guest_owner' };
  const add = action === 'add';
  const saved = room.guests[id];
  if (!add && !saved) return { status: 'guest_missing' };
  if (add && saved) return { status: 'guest_exists' };

  const guild = channel.guild;
  let member;
  if (add) {
    if (!Object.hasOwn(room.restore, 'Connect')) return { status: 'lock_required' };
    member = await guild.members.fetch({ user: id, force: true }).catch((error) => {
      if (error.code === 10007 || error.code === 10013) return null;
      throw error;
    });
    if (!member || member.guild.id !== room.guildId || member.id !== id) return { status: 'unknown_guest' };
    if (member.user.bot) return { status: 'guest_bot' };
    const { settings } = await loadProtectionStore(config);
    if (member.pending || member.isCommunicationDisabled() || member.roles.cache.has(settings.quarantineRoleId)) {
      return { status: 'guest_restricted' };
    }
  }

  // The host may have left or a moderator may have changed permissions while the form was open.
  const fresh = await channel.fetch(true);
  if (fresh?.guildId !== room.guildId || fresh.id !== room.channelId || fresh.type !== ChannelType.GuildVoice) {
    return { status: 'unavailable' };
  }
  if (guild.voiceStates.cache.get(room.ownerId)?.channelId !== room.channelId) return { status: 'disconnected' };
  const manager = fresh.permissionOverwrites;
  const reason = `Temporary room guest access ${add ? 'granted' : 'revoked'} by ${room.ownerId}`;
  if (add) {
    if (!getRoomAccess(fresh).locked) return { status: 'lock_required' };
    const grant = guestOverrides(room, fresh, member);
    if (!grant) return { status: 'guest_restricted' };
    if (!grant.length || fresh.permissionsFor(member).has(guestPermissions)) return { status: 'guest_exists' };
    const changes = Object.fromEntries(grant.map((key) => [key, true]));
    await manager.edit(member, changes, { reason });
    await mutateState(config, () => { room.guests[id] = grant; });
  } else {
    // The guest may have left the server. An explicit member type allows
    // cleanup by ID without fetching them or accidentally targeting a role.
    const current = manager.cache.get(id);
    const keys = saved.filter((key) => current?.allow.has(key, false));
    const granted = keys.reduce((bits, key) => bits | PermissionFlagsBits[key], 0n);
    if (keys.length && current.deny.bitfield === 0n && current.allow.bitfield === granted) {
      await manager.delete(id, reason);
    } else if (keys.length) {
      await manager.edit(id, Object.fromEntries(keys.map((key) => [key, null])), {
        type: OverwriteType.Member, reason,
      });
    }
    await mutateState(config, () => { delete room.guests[id]; });
  }
  return { status: 'updated', room, channel: fresh };
}

async function controlTempVoiceRoom(client, config, guildId, userId, channelId, action, value) {
  if (pendingChanges.has(channelId)) return { status: 'busy' };
  pendingChanges.add(channelId);
  try {
    const result = await getOwnedRoom(client, config, guildId, userId, channelId);
    if (result.status !== 'ready') return result;
    const { room, channel } = result;
    if (action === 'refresh') return { ...result, channel: await channel.fetch(true) };

    let updated;
    if (action === 'limit') {
      if (!/^\d{1,2}$/.test(String(value))) return { status: 'invalid_limit' };
      const limit = Number(value);
      if (limit === channel.userLimit) return result;
      const edited = await channel.setUserLimit(limit, `Temporary room limit changed by ${userId}`);
      updated = { status: 'updated', room, channel: edited, limit };
    } else if (action === 'rename') {
      const name = normalizeRoomName(value);
      if (!name || String(value).length > 100) return { status: 'invalid_name' };
      if (name === channel.name) return result;
      const edited = await channel.setName(name, `Temporary room renamed by ${userId}`);
      updated = { status: 'updated', room, channel: edited };
    } else if (['lock', 'unlock', 'hide', 'show'].includes(action)) {
      updated = await changeRoomAccess(config, room, await channel.fetch(true), action);
      if (updated.status !== 'updated') return updated;
    } else if (action === 'add' || action === 'revoke') {
      updated = await changeGuestAccess(config, room, channel, action, value);
      if (updated.status !== 'updated') return updated;
    } else {
      return { status: 'unavailable' };
    }

    const setting = {
      rename: 'name', limit: 'member limit', lock: 'lock', unlock: 'lock', hide: 'visibility', show: 'visibility',
      add: 'guest list', revoke: 'guest list',
    }[action];
    await recordActivity(config, {
      type: 'voice',
      title: 'Temporary Voice Room Updated',
      summary: `${updated.channel.name} · The owner changed the ${setting}.`,
      referenceId: `TEMP-VOICE-${action.toUpperCase()}-${channelId}-${Date.now()}`,
      memberId: userId,
      guildId,
      action: `room-${action}`,
      metadata: { channelId, limit: updated.limit },
    }).catch((error) => console.error('Failed to record temporary voice update:', error));
    return updated;
  } finally {
    pendingChanges.delete(channelId);
  }
}

async function createMemberRoom(member, trigger, config) {
  const lockKey = `${member.guild.id}:${member.id}`;

  if (creationLocks.has(lockKey) || member.voice.channelId !== trigger?.id) {
    return null;
  }

  creationLocks.add(lockKey);

  try {
    const displayName = member.displayName || member.user.globalName || member.user.username || 'Guest';
    const name = createTempVoiceRoomName(displayName);

    return await createRoom(config, {
      guild: member.guild,
      member,
      trigger,
      name,
    });
  } finally {
    creationLocks.delete(lockKey);
  }
}

async function createRoom(config, options) {
  const { guild, member, trigger, name } = options;
  let channel;

  try {
    channel = await guild.channels.create({
      name,
      type: ChannelType.GuildVoice,
      parent: trigger.parentId || undefined,
      reason: `Temporary voice room created for ${member.user.tag} (${member.id})`,
    });

    await channel.permissionOverwrites.edit(member, {
      ViewChannel: true,
      Connect: true,
      Speak: true,
      ManageChannels: true,
      ManageRoles: true,
    });

    const room = {
      channelId: channel.id,
      guildId: guild.id,
      ownerId: member.id,
      restore: {},
      guests: {},
      createdAt: new Date().toISOString(),
    };

    await mutateState(config, (state) => {
      state.channels.push(room);
      return room;
    });

    await member.voice.setChannel(channel, 'Moved into newly created temporary voice room');
    // DM delivery is optional. A closed inbox must never roll back a successful move.
    await sendOwnerPanel(config, room, channel, member).catch((error) => {
      if (error.code !== 50007) console.warn('Could not send the temporary room panel:', error.message);
    });
    await recordActivity(config, {
      type: 'voice',
      title: 'Temporary Voice Room Created',
      summary: `${channel.name} was created for ${member.displayName}.`,
      referenceId: `TEMP-VOICE-CREATED-${channel.id}-${Date.now()}`,
      memberId: member.id,
      memberName: member.displayName,
      guildId: guild.id,
      action: 'room-created',
      metadata: { channelId: channel.id },
    }).catch((error) => console.error('Failed to record temporary voice creation:', error));
    return room;
  } catch (error) {
    if (channel) {
      await channel.delete('Cleaning up a failed temporary voice room').catch(() => null);
      await mutateState(config, (state) => {
        state.channels = state.channels.filter((room) => room.channelId !== channel.id);
      }).catch(() => null);
    }

    if (error.code === 50013) {
      throw new Error('Bean needs Manage Channels, Manage Roles, Move Members, Connect, and Speak permissions.');
    }

    throw error;
  }
}

async function sendOwnerPanel(config, room, channel, member) {
  const message = await member.user.send(buildRoomPanel(room, channel));
  const active = await mutateState(config, (state) => {
    if (!state.channels.includes(room)) return false;
    room.panelMessageId = message.id;
    return true;
  });
  if (!active) await message.edit(closedRoomPanel());
}

function scheduleRoomDeletion(client, config, channelId) {
  if (roomTimers.has(channelId)) {
    return;
  }

  const timer = setTimeout(() => {
    roomTimers.delete(channelId);
    return removeEmptyRoom(client, config, channelId).catch((error) => {
      console.error(`Failed to delete empty temporary voice room ${channelId}:`, error);
    });
  }, 10000);

  timer.unref?.();
  roomTimers.set(channelId, timer);
}

async function removeEmptyRoom(client, config, channelId) {
  const state = await loadState(config);
  const room = state.channels.find((item) => item.channelId === channelId);
  if (!room) return;
  const channel = await findTrackedChannel(client, room, config);
  if (channel === undefined || channel?.members.size > 0) return;
  if (channel) await channel.delete('Temporary voice room remained empty for 10 seconds');
  await forgetRoom(client, config, channelId);
}

function cancelRoomDeletion(channelId) {
  const timer = roomTimers.get(channelId);

  if (timer) {
    clearTimeout(timer);
    roomTimers.delete(channelId);
  }
}

function normalizeRoomName(value) {
  return String(value || '')
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 100);
}

function createTempVoiceRoomName(value) {
  const prefix = '— ';
  const suffix = "'S ROOM";
  const displayName = normalizeRoomName(value).toUpperCase() || 'GUEST';
  const maximumDisplayLength = 100 - Array.from(prefix + suffix).length;
  const truncatedDisplayName = Array.from(displayName)
    .slice(0, maximumDisplayLength)
    .join('')
    .trim() || 'GUEST';

  return `${prefix}${truncatedDisplayName}${suffix}`;
}

function isTrackedRoom(state, channelId) {
  return state.channels.some((room) => room.channelId === channelId);
}

async function loadState(config) {
  const cachedState = stateCache.get(getTempVoiceStorageInfo(config).filePath);
  if (cachedState) {
    return cachedState;
  }

  const defaults = createDefaultState(config);
  const { filePath } = getTempVoiceStorageInfo(config);
  let parsed;

  try {
    parsed = JSON.parse(await fs.readFile(filePath, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') {
      throw error;
    }
  }

  const state = normalizeState(parsed, defaults);
  stateCache.set(filePath, state);
  return state;
}

async function mutateState(config, mutator) {
  const task = stateQueue.then(async () => {
    const state = await loadState(config);
    const result = await mutator(state);
    await writeState(config, state);
    return result;
  });

  stateQueue = task.catch(() => null);
  return task;
}

async function writeState(config, state) {
  const { filePath } = getTempVoiceStorageInfo(config);
  const temporaryPath = `${filePath}.${process.pid}.tmp`;

  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(temporaryPath, JSON.stringify(state, null, 2));
  await fs.rename(temporaryPath, filePath);
}

function normalizeState(input, defaults) {
  const source = input && typeof input === 'object' ? input : {};
  const settings = source.settings && typeof source.settings === 'object' ? source.settings : {};

  return {
    version: 1,
    settings: {
      enabled: settings.enabled === undefined ? defaults.settings.enabled : Boolean(settings.enabled),
      triggerChannelId: /^\d{17,20}$/.test(String(settings.triggerChannelId || ''))
        ? String(settings.triggerChannelId)
        : defaults.settings.triggerChannelId,
      emptyDelaySeconds: 10,
    },
    channels: Array.isArray(source.channels)
      ? source.channels
        .filter((room) =>
          room
          && /^\d{17,20}$/.test(String(room.channelId || ''))
          && /^\d{17,20}$/.test(String(room.guildId || ''))
          && /^\d{17,20}$/.test(String(room.ownerId || '')))
        .map((room) => ({
          channelId: String(room.channelId),
          guildId: String(room.guildId),
          ownerId: String(room.ownerId),
          panelMessageId: /^\d{17,20}$/.test(String(room.panelMessageId)) ? String(room.panelMessageId) : null,
          guests: Object.fromEntries(Object.entries(room.guests || {})
            .filter(([id, keys]) => guestId(id) === id && id !== room.ownerId && Array.isArray(keys))
            .map(([id, keys]) => [id, guestPermissions.filter((key) => keys.includes(key))])
            .filter(([, keys]) => keys.length)),
          restore: Object.fromEntries(['Connect', 'ViewChannel']
            .filter((key) => room.restore?.[key] === true || room.restore?.[key] === null)
            .map((key) => [key, room.restore[key]])),
          createdAt: room.createdAt || new Date().toISOString(),
        }))
      : [],
  };
}

module.exports = {
  controlTempVoiceRoom,
  createTempVoiceRoomName,
  deleteTempVoiceRoom,
  getOwnedRoom,
  getTempVoiceSettings,
  getTempVoiceOverview,
  getTempVoiceStorageInfo,
  handleTempVoiceStateUpdate,
  handleTrackedChannelDelete,
  initializeTempVoiceRooms,
  normalizeRoomName,
  saveTempVoiceSettings,
};
