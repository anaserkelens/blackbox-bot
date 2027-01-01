const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');
const { ChannelType, Collection, ComponentType, GuildChannel, MessageFlags, PermissionsBitField } = require('discord.js');

process.env.DISCORD_TOKEN = 'test-token';
process.env.DISCORD_GUILD_ID = '111111111111111111';
const { config } = require('../utils/config');
const { runWithGuild, getGuildConfig } = require('../utils/guildContext');
const rooms = require('../utils/tempVoiceRooms');
const interactions = require('../events/interactionCreate');
const command = require('../commands/room');

const ownerId = '333333333333333333';
const otherId = '444444444444444444';
const botId = '555555555555555555';
const messageId = '666666666666666666';
const triggerId = '777777777777777777';
const roomId = '888888888888888888';

async function setup(t, { blocked, secondary, denied = [], allowed = [] } = {}) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'bean-room-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  config.dashboard.railwayVolumeMountPath = root;
  for (const key of Object.keys(config.dashboard)) {
    if (key.endsWith('Path') && key !== 'railwayVolumeMountPath') config.dashboard[key] = null;
  }

  const id = secondary ? '222222222222222222' : config.guildId;
  const scoped = getGuildConfig(id, 'HOME SOIL');
  scoped.dashboard.features = { temporaryVoice: true };
  scoped.channels.tempVoiceTrigger = triggerId;
  const sent = [];
  const edits = [];
  const client = {
    user: { id: botId },
    guilds: { cache: new Map() },
    channels: { cache: new Map(), fetch: async () => { throw Object.assign(new Error('Deleted'), { code: 10003 }); } },
    users: { createDM: async (target) => {
      assert.equal(target, ownerId);
      return { messages: { edit: async (key, payload) => {
        assert.equal(key, messageId);
        edits.push(payload);
      } } };
    } },
  };
  const guild = {
    id, name: 'HOME SOIL', roles: { everyone: { id } },
    members: {
      me: client.user, cache: new Map(), resolve: (member) => member,
      async fetch({ user, force }) {
        assert.equal(force, true);
        const found = this.cache.get(user);
        if (!found) throw Object.assign(new Error('Unknown member'), { code: 10007 });
        return found;
      },
    },
    voiceStates: { cache: new Map() },
    channels: { create: async (options) => {
      channel.name = options.name;
      client.channels.cache.set(roomId, channel);
      return channel;
    } },
  };
  client.guilds.cache.set(id, guild);
  const permissions = new Map([[id, { id, deny: new PermissionsBitField(denied), allow: new PermissionsBitField(allowed) }]]);
  const basePermissions = new PermissionsBitField(['ViewChannel', 'Connect', 'Speak']);
  const guest = {
    id: otherId, guild, displayName: 'Harper', user: { id: otherId, bot: false },
    permissions: basePermissions, isCommunicationDisabled: () => false,
    roles: { cache: new Collection([[id, { id, permissions: basePermissions }]]) },
  };
  guild.members.cache.set(otherId, guest);
  const channel = {
    id: roomId, guildId: id, guild, client, type: ChannelType.GuildVoice, members: new Map(), userLimit: 0,
    overwritesFor: GuildChannel.prototype.overwritesFor,
    permissionsFor(target) { return GuildChannel.prototype.memberPermissions.call(this, target, true); },
    permissionOverwrites: {
      cache: permissions,
      async edit(target, values) {
        const targetId = typeof target === 'string' ? target : target.id;
        const original = permissions.get(targetId);
        const allow = new PermissionsBitField(original?.allow.bitfield);
        const deny = new PermissionsBitField(original?.deny.bitfield);
        for (const [key, value] of Object.entries(values)) {
          allow.remove(key);
          deny.remove(key);
          if (value === true) allow.add(key);
          if (value === false) deny.add(key);
        }
        permissions.set(targetId, { id: targetId, allow, deny });
        return channel;
      },
      async delete(targetId) {
        permissions.delete(targetId);
        return channel;
      },
    },
    fetch: async () => channel,
    setName: async (value) => { channel.name = value; return channel; },
    setUserLimit: async (value) => { channel.userLimit = value; return channel; },
    delete: async () => { client.channels.cache.delete(roomId); },
  };

  const member = {
    id: ownerId, displayName: 'Anas', guild,
    user: { id: ownerId, bot: false, tag: 'anas', send: async (payload) => {
      assert.equal(member.voice.channelId, roomId);
      if (blocked) throw Object.assign(new Error('DM blocked'), { code: 50007 });
      sent.push(payload);
      return { id: messageId };
    } },
    voice: { channelId: triggerId, async setChannel(destination) {
      this.channelId = destination.id;
      destination.members.set(ownerId, member);
    } },
  };
  guild.members.cache.set(ownerId, member);
  guild.voiceStates.cache.set(ownerId, member.voice);
  await runWithGuild(id, () => rooms.handleTempVoiceStateUpdate(
    { channelId: null }, { member, channelId: triggerId, channel: { id: triggerId } }, client, config,
  ));

  async function press(action, { value, userId = ownerId, guildId = null, customId, author = botId } = {}) {
    const interaction = {
      client, user: { id: userId }, guildId, message: { id: messageId, author: { id: author } },
      customId: customId || `bean-room:${id}:${roomId}:${action}`,
      isButton: () => value === undefined, isModalSubmit: () => value !== undefined, isFromMessage: () => true,
      fields: {
        getTextInputValue: () => value,
        getField: () => ({ type: action === 'revoke' ? ComponentType.StringSelect : ComponentType.TextInput }),
        getStringSelectValues: () => [value],
      },
      async deferUpdate() { this.deferred = true; },
      async editReply(payload) { this.panel = payload; },
      async showModal(modal) { this.modal = modal.toJSON(); },
      async reply(payload) { this.error = payload; },
      async followUp(payload) { this.error = payload; },
    };
    await interactions.execute(interaction);
    return interaction;
  }

  async function slash(subcommand, limit) {
    const interaction = {
      client, guild, guildId: id, user: member.user, inGuild: () => true,
      options: { getSubcommand: () => subcommand, getInteger: () => limit },
      async deferReply(options) { assert.equal(options.flags, MessageFlags.Ephemeral); },
      async editReply(payload) { this.result = payload; },
    };
    await runWithGuild(id, () => command.execute(interaction));
    return interaction.result;
  }
  return { client, guild, channel, member, guest, sent, edits, press, slash, permissions, scoped };
}

const buttons = (panel) => panel.components.flatMap((row) => row.toJSON().components);

test('one DM follows a successful move, with a working panel and forms isolated to the second server', async (t) => {
  const { sent, channel, press, guild, member, scoped, client } = await setup(t, { secondary: true });
  assert.equal(sent.length, 1);
  assert.deepEqual(buttons(sent[0]).map((item) => item.label), ['Rename', 'Member limit', 'Refresh', 'Lock', 'Hide']);
  assert.ok(buttons(sent[0]).every((item) => item.custom_id.startsWith(`bean-room:${guild.id}:${roomId}:`)));
  assert.equal(sent[0].embeds[0].toJSON().title, channel.name);
  const { modal } = await press('rename');
  assert.equal(modal.components[0].component.value, channel.name);
  const renamed = await press('rename', { value: '  Late   shift  ', customId: modal.custom_id });
  assert.equal(renamed.panel.embeds[0].toJSON().title, 'Late shift');
  assert.equal(channel.name, 'Late shift');
  const limit = await press('limit');
  assert.equal(limit.modal.components[0].component.value, '0');
  await press('limit', { value: '7' });
  assert.equal(channel.userLimit, 7);
  for (const value of ['-1', '100', '3.5', 'x', '']) {
    assert.ok((await press('limit', { value })).error);
  }
  assert.equal(channel.userLimit, 7);
  assert.ok((await press('rename', { value: '  ' })).error);
  assert.ok((await press('rename', { value: 'x'.repeat(101) })).error);
  assert.equal(channel.name, 'Late shift');
  channel.userLimit = 12;
  assert.equal((await press('refresh')).panel.embeds[0].toJSON().fields[0].value, '12');
  assert.equal(sent.length, 1);
  assert.equal(config.guildId, process.env.DISCORD_GUILD_ID);
  assert.equal((await rooms.getTempVoiceOverview(client, config)).channels.length, 0);
  assert.equal((await rooms.getTempVoiceOverview(client, scoped)).channels.length, 1);

  assert.ok((await press('lock', { userId: otherId })).error);
  assert.ok((await press('hide', { guildId: config.guildId })).error);
  assert.ok((await press('rename', { author: otherId })).error);
  await press('lock');
  assert.ok((await press('add', { guildId: config.guildId, value: otherId })).error);
  assert.ok(!channel.permissionOverwrites.cache.has(otherId));
  assert.ok((await press('add', { value: otherId })).panel);
  const saved = JSON.parse(await fs.readFile(rooms.getTempVoiceStorageInfo(scoped).filePath, 'utf8'));
  assert.deepEqual(saved.channels[0].guests[otherId], ['ViewChannel', 'Connect']);
  assert.equal((await rooms.getTempVoiceOverview(client, config)).channels.length, 0);
  const stale = await press('limit');
  member.voice.channelId = triggerId;
  assert.ok((await press('limit', { customId: stale.modal.custom_id, value: '2' })).error);
  assert.equal(channel.userLimit, 12);
});

test('blocked DMs still allow a private /room panel and /room limit', async (t) => {
  const { guild, channel, sent, slash, press } = await setup(t, { blocked: true });
  assert.equal(sent.length, 0);
  assert.deepEqual(command.data.toJSON().options.map((option) => option.name), ['panel', 'limit']);
  const panel = await slash('panel');
  assert.equal(buttons(panel).length, 5);
  await press('limit', { guildId: guild.id, value: '4' });
  assert.equal(channel.userLimit, 4);
  await slash('limit', 0);
  assert.equal(channel.userLimit, 0);
  assert.equal(sent.length, 0);
});

test('lock and hide preserve other overrides, survive a restart and restore exactly the prior access', async (t) => {
  const { guild, client, channel, permissions, scoped, press } = await setup(t, {
    allowed: ['Connect'], denied: ['SendMessages'],
  });
  const locked = await press('lock');
  assert.ok(buttons(locked.panel).some((item) => item.label === 'Unlock'));
  await press('hide');
  assert.ok(permissions.get(guild.id).deny.has(['ViewChannel', 'Connect', 'SendMessages']));
  for (const memberId of [ownerId, botId]) {
    assert.ok(permissions.get(memberId).allow.has(['ViewChannel', 'Connect']));
  }
  const overview = await rooms.getTempVoiceOverview(client, scoped);
  assert.equal(overview.channels[0].hidden, true);
  assert.equal(overview.channels[0].locked, true);
  assert.equal(overview.channels[0].panelMessageId, undefined);

  const oldPath = rooms.getTempVoiceStorageInfo(scoped).filePath;
  scoped.dashboard.tempVoicePath = path.join(path.dirname(oldPath), 'restart.json');
  await fs.copyFile(oldPath, scoped.dashboard.tempVoicePath);
  await rooms.initializeTempVoiceRooms(client, scoped);
  assert.ok(permissions.get(guild.id).deny.has(['ViewChannel', 'Connect']));
  await press('unlock');
  assert.ok(permissions.get(guild.id).allow.has('Connect'));
  assert.ok(permissions.get(guild.id).deny.has('ViewChannel'));
  await press('show');
  assert.equal(permissions.get(guild.id).deny.has('ViewChannel'), false);
  assert.equal(permissions.get(guild.id).allow.has('ViewChannel'), false);
  assert.ok(permissions.get(guild.id).deny.has('SendMessages'));
  assert.equal(channel.members.size, 1);
});

test('the creator cannot lift server restrictions that Bean did not apply', async (t) => {
  const { guild, permissions, sent, press } = await setup(t, { denied: ['Connect', 'ViewChannel'] });
  assert.equal(buttons(sent[0]).filter((item) => item.disabled).length, 2);
  assert.ok(!buttons(sent[0]).some((item) => item.label === 'Add member'));
  assert.ok((await press('add', { value: otherId })).error);
  assert.ok(!permissions.has(otherId));
  assert.ok((await press('show')).error);
  assert.ok((await press('unlock')).error);
  assert.ok(permissions.get(guild.id).deny.has(['Connect', 'ViewChannel']));
});

test('a guest can join a hidden, locked room until the owner revokes their access', async (t) => {
  const { guild, channel, guest, sent, press, permissions, client, scoped } = await setup(t);
  const locked = await press('lock');
  assert.ok(buttons(locked.panel).some((item) => item.label === 'Add member'));
  await press('hide');
  assert.ok(!channel.permissionsFor(guest).has('Connect'));
  const { modal } = await press('add');
  assert.equal(modal.components[0].component.type, ComponentType.TextInput);
  const added = await press('add', { value: otherId, customId: modal.custom_id });
  assert.equal(added.error, undefined);
  assert.ok(channel.permissionsFor(guest).has(['ViewChannel', 'Connect']));
  assert.deepEqual(permissions.get(otherId).allow.toArray().sort(), ['Connect', 'ViewChannel']);
  assert.ok(permissions.get(guild.id).deny.has(['ViewChannel', 'Connect']));
  assert.equal(added.panel.embeds[0].toJSON().fields.at(-1).value, `<@${otherId}>`);
  assert.deepEqual(added.panel.allowedMentions.parse, []);
  assert.ok(buttons(added.panel).some((item) => item.label === 'Revoke access'));
  assert.ok((await press('add', { value: otherId })).error);
  assert.equal((await rooms.getTempVoiceOverview(client, scoped)).channels[0].guests, undefined);
  const revoke = await press('revoke');
  const select = revoke.modal.components[0].component;
  assert.equal(select.type, ComponentType.StringSelect);
  assert.equal(select.options[0].label, guest.displayName);
  assert.equal(select.options[0].value, otherId);
  const revoked = await press('revoke', { value: otherId, customId: revoke.modal.custom_id });
  assert.ok(!buttons(revoked.panel).some((item) => item.label === 'Revoke access'));
  assert.ok(!permissions.has(otherId));
  assert.ok(!channel.permissionsFor(guest).has('Connect'));
  assert.ok(permissions.get(guild.id).deny.has(['ViewChannel', 'Connect']));
  assert.equal(sent.length, 1);
  assert.equal(channel.members.size, 1);
});

test('guest access survives restarts and revocation preserves other permission overrides', async (t) => {
  const { client, scoped, guild, channel, guest, permissions, press } = await setup(t);
  await channel.permissionOverwrites.edit(guest, { ViewChannel: true, Speak: false, SendMessages: true });
  await press('lock');
  assert.ok((await press('add', { value: ` <@!${otherId}> ` })).panel);
  assert.ok(permissions.get(otherId).allow.has('Connect'));
  const oldPath = rooms.getTempVoiceStorageInfo(scoped).filePath;
  scoped.dashboard.tempVoicePath = path.join(path.dirname(oldPath), 'restart.json');
  await fs.copyFile(oldPath, scoped.dashboard.tempVoicePath);
  await rooms.initializeTempVoiceRooms(client, scoped);
  const unlocked = await press('unlock');
  assert.ok(buttons(unlocked.panel).some((item) => item.label === 'Revoke access'));
  assert.ok(!buttons(unlocked.panel).some((item) => item.label === 'Add member'));
  guild.members.cache.delete(otherId);
  assert.ok((await press('revoke', { value: otherId })).panel);
  const { allow, deny } = permissions.get(otherId);
  assert.ok(allow.has(['ViewChannel', 'SendMessages']));
  assert.ok(deny.has('Speak'));
  assert.ok(!allow.has('Connect') && !deny.has('Connect'));
});

test('revoking access leaves a later moderator denial and the connected guest in place', async (t) => {
  const { guest, channel, permissions, press } = await setup(t);
  await press('lock');
  await press('add', { value: otherId });
  await press('hide');
  assert.ok(channel.permissionsFor(guest).has(['ViewChannel', 'Connect']));
  channel.members.set(otherId, guest);
  await channel.permissionOverwrites.edit(guest, { Connect: false });
  assert.ok((await press('revoke', { value: otherId })).panel);
  assert.equal(permissions.get(otherId).allow.bitfield, 0n);
  assert.ok(permissions.get(otherId).deny.has('Connect'));
  assert.ok(channel.members.has(otherId));
});

test('guest forms require the connected owner, a current lock, and an eligible server member', async (t) => {
  const { member, guest, permissions, press, channel } = await setup(t);
  await press('lock');
  const { modal } = await press('add');
  for (const value of ['abc', '18446744073709551616', '<@&444444444444444444>', ownerId, '999999999999999999']) {
    assert.ok((await press('add', { value })).error);
  }
  assert.ok((await press('add', { userId: otherId, value: otherId })).error);
  member.voice.channelId = triggerId;
  assert.ok((await press('add', { value: otherId })).error);
  member.voice.channelId = roomId;
  guest.user.bot = true;
  assert.ok((await press('add', { value: otherId })).error);
  guest.user.bot = false;
  guest.isCommunicationDisabled = () => true;
  assert.ok((await press('add', { value: otherId })).error);
  guest.isCommunicationDisabled = () => false;
  await press('unlock');
  assert.ok((await press('add', { value: otherId, customId: modal.custom_id })).error);
  await press('lock');
  const role = { id: '999999999999999999', permissions: new PermissionsBitField() };
  guest.roles.cache.set(role.id, role);
  await channel.permissionOverwrites.edit(role, { Connect: false });
  assert.ok((await press('add', { value: otherId })).error);
  assert.ok(!permissions.has(otherId));
  await channel.permissionOverwrites.edit(role, { Connect: null });
  await channel.permissionOverwrites.edit(guest, { ViewChannel: false });
  assert.ok((await press('add', { value: otherId })).error);
  assert.ok((await press('revoke', { value: otherId })).error);
  assert.ok(permissions.get(otherId).deny.has('ViewChannel'));
  assert.equal(permissions.get(otherId).allow.bitfield, 0n);
});

test('dashboard deletion retires the saved DM, stale controls cannot change another room', async (t) => {
  const { client, guild, edits, press, slash } = await setup(t);
  await slash('limit', 5);
  assert.equal(edits.at(-1).embeds[0].toJSON().fields[0].value, '5');
  await rooms.deleteTempVoiceRoom(client, config, roomId);
  assert.deepEqual(edits.at(-1).components, []);
  assert.equal((await press('lock')).panel.components.length, 0);
  assert.ok((await press('rename')).error);
  assert.equal(await rooms.handleTrackedChannelDelete({ id: roomId, guild, client }, config), false);
});

test('discord.js DM forms edit the original panel without posting another message', async (t) => {
  const { Client, ButtonInteraction, ModalSubmitInteraction, InteractionResponseType } = require('discord.js');
  const { channel, guild, sent, permissions, press } = await setup(t);
  const client = new Client({ intents: [] });
  t.after(() => client.destroy());
  client.user = { id: botId };
  client.guilds.cache.set(guild.id, guild);
  client.channels.cache.set(roomId, channel);
  const dm = { id: '787878787878787878', type: ChannelType.DM };
  const message = {
    id: messageId, channel_id: dm.id, content: '', type: 0,
    author: { id: botId, bot: true, username: 'Bean', discriminator: '0001' },
    components: sent[0].components.map((row) => row.toJSON()),
  };
  const base = {
    application_id: botId, id: '797979797979797979', token: 'test', channel: dm, message,
    user: { id: ownerId, username: 'Anas', discriminator: '0' }, entitlements: [], context: 1,
  };
  const callbacks = [];
  const changes = [];
  t.mock.method(client.rest, 'post', async (route, { body }) => { callbacks.push(body); });
  t.mock.method(client.rest, 'patch', async (route, { body }) => {
    changes.push({ route, body });
    return JSON.parse(JSON.stringify({ ...message, ...body }));
  });
  async function submit(label, input) {
    const button = message.components.flatMap((row) => row.components).find((item) => item.label === label);
    await interactions.execute(new ButtonInteraction(client, {
      ...base, type: 3, data: { custom_id: button.custom_id, component_type: ComponentType.Button },
    }));
    const modal = callbacks.at(-1);
    assert.equal(modal.type, InteractionResponseType.Modal);
    assert.equal(modal.data.components[0].component.type, input.type);
    await interactions.execute(new ModalSubmitInteraction(client, {
      ...base, type: 5, data: {
        custom_id: modal.data.custom_id,
        components: [{ type: ComponentType.Label, id: 1, component: { id: 2, custom_id: 'value', ...input } }],
      },
    }));
    assert.equal(callbacks.at(-1).type, InteractionResponseType.DeferredMessageUpdate);
    assert.match(decodeURIComponent(changes.at(-1).route), /messages\/@original$/);
    message.components = changes.at(-1).body.components;
  }
  await submit('Member limit', { type: ComponentType.TextInput, value: '8' });
  assert.equal(channel.userLimit, 8);
  assert.equal(changes[0].body.embeds[0].fields[0].value, '8');
  message.components = (await press('lock')).panel.components.map((row) => row.toJSON());
  await submit('Add member', { type: ComponentType.TextInput, value: otherId });
  assert.ok(permissions.get(otherId).allow.has('Connect'));
  await submit('Revoke access', { type: ComponentType.StringSelect, values: [otherId] });
  assert.ok(!permissions.has(otherId));
  assert.equal(callbacks.length, 6);
  assert.equal(changes.length, 3);
});

test('returning during the grace period keeps controls active and empty cleanup retires them once', async (t) => {
  const { client, channel, member, edits } = await setup(t);
  const timers = [];
  t.mock.method(global, 'setTimeout', (callback, ms) => {
    assert.equal(ms, 10000);
    const timer = { callback };
    timers.push(timer);
    return timer;
  });
  t.mock.method(global, 'clearTimeout', (timer) => { timer.canceled = true; });
  const outside = { member, channelId: null };
  const inside = { member, channelId: roomId, channel };
  channel.members.clear();
  await rooms.handleTempVoiceStateUpdate(inside, outside, client, config);
  channel.members.set(ownerId, member);
  await rooms.handleTempVoiceStateUpdate(outside, inside, client, config);
  assert.ok(timers[0].canceled);
  assert.equal(edits.length, 0);
  channel.members.clear();
  await rooms.handleTempVoiceStateUpdate(inside, outside, client, config);
  await timers[1].callback();
  assert.equal(client.channels.cache.has(roomId), false);
  assert.equal(edits.length, 1);
  assert.deepEqual(edits[0].components, []);
  assert.equal(await rooms.handleTrackedChannelDelete(channel, config), false);
});
