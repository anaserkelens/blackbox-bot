const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { once } = require('node:events');
const { test } = require('node:test');
const { Client, ClientUser, GuildMemberManager } = require('discord.js');
const { restoreBeanArtworkOnce } = require('../scripts/restore-bean-artwork');

process.env.DISCORD_TOKEN = 'test-token';
process.env.DISCORD_GUILD_ID = '111111111111111111';
const { config } = require('../utils/config');
const { startDashboard } = require('../utils/dashboardServer');

test('one-time repair updates only the original Bean account images and skips future boots', async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'bean-artwork-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const client = new Client({ intents: [] });
  t.after(() => client.destroy());
  const account = {
    id: '555555555555555555', username: 'Bean', discriminator: '2164',
    bot: true, avatar: 'old-avatar', banner: 'old-banner',
  };
  const settings = { clientId: account.id, dashboard: { railwayVolumeMountPath: root } };
  client.user = new ClientUser(client, account);
  const updates = [];
  t.mock.method(client.rest, 'patch', async (route, { body }) => {
    updates.push({ route: decodeURIComponent(route), body: JSON.parse(JSON.stringify(body)) });
    return { ...account, avatar: 'blue-avatar', banner: 'blue-banner' };
  });

  assert.equal(await restoreBeanArtworkOnce(client.user, { ...settings, isAdditionalGuild: true }), 'skipped');
  assert.equal(await restoreBeanArtworkOnce(client.user, { ...settings, clientId: '666666666666666666' }), 'skipped');
  assert.equal(await restoreBeanArtworkOnce(new ClientUser(client, { ...account, discriminator: '0001' }), settings), 'skipped');
  assert.equal(await restoreBeanArtworkOnce(client.user, { dashboard: {} }), 'no-storage');
  assert.equal(updates.length, 0);

  assert.equal(await restoreBeanArtworkOnce(client.user, settings), 'restored');
  assert.equal(client.user.avatar, 'blue-avatar');
  assert.equal(client.user.banner, 'blue-banner');
  assert.equal(updates[0].route, '/users/@me');
  assert.deepEqual(Object.keys(updates[0].body).sort(), ['avatar', 'banner']);
  for (const field of ['avatar', 'banner']) {
    const png = await fs.readFile(path.join(__dirname, '../dashboard/assets', `bean-default-${field}.png`));
    assert.equal(updates[0].body[field], 'data:image/png;base64,' + png.toString('base64'));
  }
  const restarted = new ClientUser(client, { ...account, avatar: 'later-choice' });
  assert.equal(await restoreBeanArtworkOnce(restarted, settings), 'already-restored');
  assert.equal(updates.length, 1);
});

test('a rejected Discord edit does not mark the artwork as restored', async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'bean-retry-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const settings = { dashboard: { settingsPath: path.join(root, 'settings.json') } };
  const user = {
    id: '555555555555555555', username: 'Bean', discriminator: '2164', bot: true,
    edit: async () => { throw new Error('Rejected'); },
  };
  await assert.rejects(restoreBeanArtworkOnce(user, settings), /Rejected/);
  assert.deepEqual(await fs.readdir(root), []);
  user.edit = async () => ({ avatar: 'restored', banner: 'restored' });
  assert.equal(await restoreBeanArtworkOnce(user, settings), 'restored');
});

test('Bean profile edits and blue artwork resets only PATCH the selected guild member', async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'bean-profile-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  Object.assign(config.dashboard, {
    enabled: true, passwordLoginEnabled: true, password: 'test', port: 0, railwayVolumeMountPath: root,
  });
  const first = config.guildId;
  const second = '222222222222222222';
  const patches = [];
  const globalWrites = [];
  const forbidden = () => globalWrites.push('account write');
  const client = {
    guilds: { cache: new Map() }, isReady: () => true,
    application: { description: 'Default bio', edit: forbidden },
    user: {
      id: '555555555555555555', username: 'bean', displayName: 'Bean', tag: 'Bean#2146',
      displayAvatarURL: () => 'account-avatar', bannerURL: () => 'account-banner',
      setUsername: forbidden, setAvatar: forbidden, setBanner: forbidden, setPresence: forbidden, edit: forbidden,
    },
  };
  let deny = false;
  for (const id of [first, second]) {
    const saved = {};
    const guild = { id, name: id === first ? 'Original' : 'Second' };
    const snapshot = () => ({
      guild, nickname: saved.nick || null,
      avatarURL: () => saved.avatar && id + '/avatar',
      bannerURL: () => saved.banner && id + '/banner',
    });
    // Exercise discord.js serialization and routing with a local transport.
    guild.members = {
      guild, fetchMe: async () => snapshot(), editMe: GuildMemberManager.prototype.editMe,
      _add: () => snapshot(),
      client: { rest: { patch: async (route, options) => {
        const body = JSON.parse(JSON.stringify(options.body));
        patches.push({ route, body });
        if (deny) throw Object.assign(new Error('Denied'), { code: 50013 });
        Object.assign(saved, body);
        return saved;
      } } },
    };
    client.guilds.cache.set(id, guild);
  }
  const server = startDashboard(client);
  await once(server, 'listening');
  t.after(async () => { server.closeAllConnections(); await new Promise((resolve) => server.close(resolve)); });
  const base = 'http://127.0.0.1:' + server.address().port;
  const login = await fetch(base + '/api/login', { method: 'POST', body: JSON.stringify({ password: 'test' }) });
  const token = (await login.json()).sessionToken;
  async function request(id, action = '', body, expected = 200) {
    const headers = { Authorization: 'Bearer ' + token };
    if (id) headers['X-Bean-Guild-Id'] = id;
    const response = await fetch(base + '/api/bot' + (action ? '/' + action : ''), {
      headers, method: action ? 'POST' : 'GET', body: JSON.stringify(body),
    });
    const result = await response.json();
    assert.equal(response.status, expected, result.error);
    return result;
  }

  const original = await request(first);
  assert.equal(original.accountDisplayName, 'Bean');
  assert.equal(original.avatarUrl, 'account-avatar');
  assert.equal(original.bannerUrl, 'account-banner');
  assert.equal(original.bio, 'Default bio');
  assert.equal('presence' in original, false);
  await request(null, 'reset', { field: 'all' }, 400);
  await request('333333333333333333', 'nickname', { nickname: 'Bad' }, 403);
  await request(second, 'nickname', { username: 'Global' }, 400);
  await request(second, 'nickname', { nickname: 'a'.repeat(33) }, 400);
  await request(second, 'bio', { bio: 'a'.repeat(191) }, 400);
  await request(second, 'banner', { image: { dataUrl: 'invalid' } }, 400);
  await request(second, 'reset', { field: 'username' }, 400);
  await request(second, 'presence', { status: 'idle' }, 404);
  assert.equal(patches.length, 0);

  const image = { dataUrl: 'data:image/png;base64,YmVhbg==' };
  const named = await request(second, 'nickname', { nickname: '  Radio  ', username: 'Other', avatar: 'bad' });
  assert.equal(named.displayName, 'Radio');
  assert.equal(named.tag, 'Bean#2146');
  assert.deepEqual(patches.at(-1).body, { nick: 'Radio' });
  for (const kind of ['avatar', 'banner']) {
    const result = await request(second, kind, { image });
    assert.deepEqual(patches.at(-1).body, { [kind]: image.dataUrl });
    assert.equal(result[kind + 'Url'], second + '/' + kind);
  }
  const customized = await request(second, 'bio', { bio: 'Only here.' });
  assert.equal(customized.accountBio, 'Default bio');
  for (const guildId of [first, second]) {
    const response = await fetch(base + '/api/session', {
      headers: { Authorization: 'Bearer ' + token, 'X-Bean-Guild-Id': guildId },
    });
    const { botIdentity } = await response.json();
    const profile = guildId === first ? original : customized;
    assert.deepEqual(botIdentity, { displayName: profile.displayName, avatarUrl: profile.avatarUrl });
  }
  assert.deepEqual(patches.at(-1).body, { bio: 'Only here.' });
  assert.equal((await request(second)).bio, 'Only here.');
  deny = true;
  await request(second, 'bio', { bio: 'Rejected' }, 400);
  await request(second, 'nickname', { nickname: 'Denied' }, 403);
  deny = false;
  assert.equal((await request(second)).bio, 'Only here.');
  assert.deepEqual(await request(first), original);

  for (const field of ['avatar', 'banner', 'nickname', 'bio']) {
    await request(second, 'reset', { field });
    const { body } = patches.at(-1);
    const key = field === 'nickname' ? 'nick' : field;
    assert.deepEqual(Object.keys(body), [key]);
    if (field === 'avatar' || field === 'banner') {
      const file = await fs.readFile(path.join(__dirname, '../dashboard/assets', 'bean-default-' + field + '.png'));
      assert.equal(body[field], 'data:image/png;base64,' + file.toString('base64'));
    } else assert.equal(body[key], null);
  }
  const reset = await request(second, 'reset', { field: 'all' });
  assert.deepEqual(Object.keys(patches.at(-1).body).sort(), ['avatar', 'banner', 'bio', 'nick']);
  assert.equal(reset.bio, 'Default bio');
  assert.equal(reset.nickname, '');
  assert.deepEqual(await request(first), original);
  assert.ok(patches.every(({ route }) => decodeURIComponent(route) === '/guilds/' + second + '/members/@me'));
  await Promise.all([first, second].map((id) => request(id, 'bio', { bio: id })));
  assert.equal((await request(first)).bio, first);
  assert.equal((await request(second)).bio, second);
  assert.deepEqual(globalWrites, []);
});
