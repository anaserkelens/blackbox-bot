const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');
const { Collection } = require('discord.js');

const first = '111111111111111111';
const second = '222222222222222222';
process.env.DISCORD_TOKEN = 'test-token';
process.env.DISCORD_GUILD_ID = first;
const { config } = require('../utils/config');
const { runWithGuild } = require('../utils/guildContext');
const { getTelemetrySnapshot } = require('../utils/telemetry');
const {
  getMailboxScheduleStorageInfo, listScheduledMailboxPosts, startMailboxScheduler,
} = require('../utils/mailboxScheduler');
const ticketHandler = require('../events/ticketHandler');
const ticketSetup = require('../commands/ticketsetup');

test('one broken queue cannot stop a different server or retry an already delivered post', async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'bean-delivery-'));
  t.after(() => fs.rm(root, { force: true, recursive: true }));
  config.dashboard.mailboxSchedulePath = path.join(root, 'scheduled-mailbox.json');
  config.dashboard.activityPath = path.join(root, 'activity-feed.json');
  const sent = [];
  const client = {
    guilds: { cache: new Map([first, second].map((id) => [id, { id }])) },
    isReady: () => true,
    channels: { cache: new Map() },
  };
  const schedules = new Map();
  for (const id of [first, second]) {
    await runWithGuild(id, async () => {
      const { filePath } = getMailboxScheduleStorageInfo(config);
      const channelId = String(BigInt(id) + 1n);
      const logId = String(BigInt(id) + 2n);
      config.channels.operationLog = logId;
      client.channels.cache.set(channelId, {
        guildId: id, isSendable: () => true,
        send: async () => { sent.push(id); return { id: '123' }; },
      });
      client.channels.cache.set(logId, {
        guildId: id, isSendable: () => true,
        send: async () => { throw new Error('Log unavailable for ' + id); },
      });
      const queue = JSON.stringify({ jobs: [{
        id: 'interrupted', status: 'publishing', channelId, scheduledAt: new Date(0).toISOString(),
        payload: { blocks: [{ type: 'text', content: 'Hello' }] },
      }] });
      await fs.mkdir(path.dirname(filePath), { recursive: true });
      await fs.writeFile(filePath, id === first ? '{' : queue);
      schedules.set(id, { filePath, queue });
    });
  }
  let tick;
  t.mock.method(globalThis, 'setInterval', (callback) => {
    tick = callback;
    return { unref() {} };
  });
  await startMailboxScheduler(client, config);
  assert.deepEqual(sent, [second]);
  const failures = (id) => runWithGuild(id, () => getTelemetrySnapshot(client).errors);
  assert.ok(failures(first).some((entry) => entry.source.includes('Mailbox')));
  assert.ok(failures(second).some((entry) => entry.message.includes('Log unavailable for ' + second)));
  assert.ok(!failures(first).some((entry) => entry.message.includes(second)));
  assert.equal((await runWithGuild(second, () => listScheduledMailboxPosts(config)))[0].status, 'sent');
  const broken = schedules.get(first);
  assert.equal(await fs.readFile(broken.filePath, 'utf8'), '{');
  await fs.writeFile(broken.filePath, broken.queue);
  await tick();
  await tick();
  assert.deepEqual(sent, [second, first]);
});

test('ticket creation and transcripts use only the selected server’s ticket log', async (t) => {
  const user = { id: '555555555555555555', username: 'test', tag: 'test', displayAvatarURL: () => 'https://example.com/a.png' };
  const client = { channels: { cache: new Map() }, users: { fetch: async () => null } };
  const logs = [];
  t.mock.method(globalThis, 'setTimeout', () => ({}));
  for (const id of [first, second]) {
    await runWithGuild(id, async () => {
      const launcherId = String(BigInt(id) + 3n);
      const ticketLog = String(BigInt(id) + 4n);
      const operations = String(BigInt(id) + 5n);
      config.channels = { tickets: launcherId, ticketLogs: ticketLog, operationLog: operations };
      config.dashboard.features = { tickets: true };
      config.roles.staff = null;
      const thread = {
        id: String(BigInt(id) + 6n), guildId: id, name: 'support',
        members: { add: async () => {} }, send: async () => {},
        messages: { fetch: async () => new Collection([['1', { createdAt: new Date(), author: user, content: 'Private ' + id }]]) },
      };
      let panel;
      client.channels.cache.set(launcherId, {
        guildId: id, isSendable: () => true, isTextBased: () => true,
        threads: { create: async () => thread }, send: async (payload) => { panel = payload; },
      });
      for (const dest of [ticketLog, operations]) {
        client.channels.cache.set(dest, { guildId: id, isSendable: () => true,
          send: async (payload) => logs.push([dest, payload.files?.[0]?.attachment.toString()]) });
      }
      const interaction = {
        client, user, guildId: id, guild: { id, roles: { fetch: () => assert.fail('No staff role configured') } },
        deferReply: async () => {}, editReply: async () => {},
        isButton: () => true, customId: 'create_ticket',
      };
      await ticketSetup.execute(interaction);
      assert.doesNotMatch(JSON.stringify(panel), /<@&(null|undefined)>/);
      await ticketHandler.execute(interaction);
      await ticketHandler.execute({
        ...interaction, channel: thread, customId: 'close_ticket_modal',
        isButton: () => false, isModalSubmit: () => true, fields: { getTextInputValue: () => 'Resolved' },
      });
      assert.deepEqual(logs.map(([dest]) => dest), [ticketLog, ticketLog]);
      assert.ok(logs[1][1].includes('Private ' + id));
      logs.length = 0;
    });
  }
});
