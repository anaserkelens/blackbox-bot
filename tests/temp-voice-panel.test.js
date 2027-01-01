const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');
const { ChannelType, MessageFlags, PermissionsBitField } = require('discord.js');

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
    members: { me: client.user, cache: new Map() },
    voiceStates: { cache: new Map() },
    channels: { create: async (options) => {
      channel.name = options.name;
      client.channels.cache.set(roomId, channel);
      return channel;
    } },
  };
  client.guilds.cache.set(id, guild);
  const permissions = new Map([[id, { deny: new PermissionsBitField(denied), allow: new PermissionsBitField(allowed) }]]);
  const channel = {
    id: roomId, guildId: id, guild, client, type: ChannelType.GuildVoice, members: new Map(), userLimit: 0,
    permissionOverwrites: {
      cache: permissions,
      async edit(target, values) {
        const original = permissions.get(target.id);
        const allow = new PermissionsBitField(original?.allow.bitfield);
        const deny = new PermissionsBitField(original?.deny.bitfield);
        for (const [key, value] of Object.entries(values)) {
          allow.remove(key);
          deny.remove(key);
          if (value === true) allow.add(key);
          if (value === false) deny.add(key);
        }
        permissions.set(target.id, { allow, deny });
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
      fields: { getTextInputValue: () => value },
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
  return { client, guild, channel, member, sent, edits, press, slash, permissions, scoped };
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
  assert.ok((await press('show')).error);
  assert.ok((await press('unlock')).error);
  assert.ok(permissions.get(guild.id).deny.has(['Connect', 'ViewChannel']));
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

test('discord.js DM modal edits the original panel without posting another message', async (t) => {
  const { Client, ButtonInteraction, ModalSubmitInteraction, InteractionResponseType } = require('discord.js');
  const { channel, guild, sent } = await setup(t);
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
  const button = buttons(sent[0]).find((item) => item.label === 'Member limit');
  await interactions.execute(new ButtonInteraction(client, {
    ...base, type: 3, data: { custom_id: button.custom_id, component_type: 2 },
  }));
  assert.equal(callbacks[0].type, InteractionResponseType.Modal);
  await interactions.execute(new ModalSubmitInteraction(client, {
    ...base, type: 5, data: {
      custom_id: callbacks[0].data.custom_id,
      components: [{ type: 18, id: 1, component: { type: 4, id: 2, custom_id: 'value', value: '8' } }],
    },
  }));
  assert.deepEqual(callbacks.map((call) => call.type), [
    InteractionResponseType.Modal, InteractionResponseType.DeferredMessageUpdate,
  ]);
  assert.equal(channel.userLimit, 8);
  assert.equal(changes.length, 1);
  assert.match(decodeURIComponent(changes[0].route), /messages\/@original$/);
  assert.equal(changes[0].body.embeds[0].fields[0].value, '8');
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
