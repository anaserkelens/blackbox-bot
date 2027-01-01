const fs = require('node:fs/promises');
const path = require('node:path');
const { getDashboardSettingsStorageInfo } = require('./dashboardSettings');

const pendingEdits = new Set();
const fields = ['nickname', 'avatar', 'banner', 'bio'];

function profileError(message, statusCode = 400) {
  return Object.assign(new Error(message), { statusCode });
}

// Discord accepts a guild bio but doesn't include it in discord.js GuildMember.
// Only cache the last successful bio override. Images and nicknames live on Discord.
function getProfileStorageInfo(config) {
  const settings = getDashboardSettingsStorageInfo(config);
  return {
    ...settings,
    filePath: path.join(path.dirname(settings.filePath), `server-profile-${config.guildId}.json`),
  };
}

async function loadBio(config) {
  try {
    const saved = JSON.parse(await fs.readFile(getProfileStorageInfo(config).filePath, 'utf8'));
    return saved.guildId === config.guildId && typeof saved.bio === 'string' ? saved.bio : null;
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

async function saveBio(config, bio) {
  const { filePath } = getProfileStorageInfo(config);
  const temp = `${filePath}.${process.pid}.tmp`;
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(temp, JSON.stringify({ guildId: config.guildId, bio }));
  await fs.rename(temp, filePath);
}

function serverIdentity(user, guild, member, size) {
  if (member?.guild && member.guild.id !== guild.id) throw profileError('Server profile mismatch.', 409);
  return {
    displayName: member?.nickname || member?.displayName || user?.displayName || user?.username || 'Bean',
    avatarUrl: member?.avatarURL?.({ size }) || member?.displayAvatarURL?.({ size })
      || user?.displayAvatarURL?.({ size }) || null,
  };
}

async function getSessionBotIdentity(client, guild) {
  const member = guild.members?.me
    || (client.isReady() && await guild.members?.fetchMe?.().catch(() => null));
  return serverIdentity(client.user, guild, member, 256);
}

async function getServerProfile(client, guild, config, updatedMember) {
  if (!guild || guild.id !== config.guildId) throw profileError('Select a server first.');
  const user = client.user;
  let member = updatedMember;
  if (!member && client.isReady()) {
    member = await guild.members.fetchMe?.({ force: true }).catch(() => null) || guild.members.me;
    if (!member) throw profileError('Could not load Bean’s profile in this server.', 503);
  }
  const identity = serverIdentity(user, guild, member, 256);

  const bio = await loadBio(config);
  if (client.isReady()) {
    if (!member?.banner && user?.banner === undefined) await user?.fetch?.(true).catch(() => null);
    if (client.application?.description == null) {
      await client.application?.fetch?.().catch(() => null);
    }
  }
  const bannerUrl = member?.bannerURL?.({ size: 1024 });
  const accountBio = client.application?.description ?? '';
  return {
    ok: true,
    botReady: client.isReady(),
    guildId: guild.id,
    guildName: guild.name,
    id: user?.id || null,
    tag: user?.tag || null,
    username: user?.username || null,
    nickname: member?.nickname || '',
    ...identity,
    accountDisplayName: user?.displayName || user?.username || 'Bean',
    accountBio,
    bannerUrl: bannerUrl || user?.bannerURL?.({ size: 1024 }) || null,
    bio: bio ?? accountBio,
    overrides: { avatar: Boolean(member?.avatar || member?.avatarURL?.({ size: 256 })), banner: Boolean(bannerUrl), bio: bio !== null },
  };
}

function normalizeImage(image, config) {
  const match = typeof image?.dataUrl === 'string'
    && image.dataUrl.match(/^data:image\/(gif|jpe?g|png|webp);base64,([a-z0-9+/]+={0,2})$/i);
  if (!match) throw profileError('Choose a PNG, JPG, GIF, or WebP image.');
  const buffer = Buffer.from(match[2], 'base64');
  if (!buffer.length) throw profileError('Image upload was empty.');
  if (buffer.length > config.dashboard.maxUploadBytes) {
    throw profileError('The image exceeds the dashboard upload limit.', 413);
  }
  const type = match[1].toLowerCase().replace(/^jpg$/, 'jpeg');
  return `data:image/${type};base64,${buffer.toString('base64')}`;
}

async function readDefaultArtwork(field) {
  if (field !== 'avatar' && field !== 'banner') throw profileError('Unknown artwork.');
  const file = path.join(__dirname, '..', 'dashboard', 'assets', `bean-default-${field}.png`);
  return 'data:image/png;base64,' + await fs.readFile(file, 'base64');
}

async function buildChanges(action, body, config) {
  if (action === 'reset') {
    const { field } = body;
    if (!fields.includes(field) && field !== 'all') throw profileError('Choose a profile field to reset.');
    const changes = {};
    for (const key of field === 'all' ? fields : [field]) {
      if (key === 'avatar' || key === 'banner') {
        changes[key] = await readDefaultArtwork(key);
      } else {
        changes[key === 'nickname' ? 'nick' : key] = null;
      }
    }
    return changes;
  }
  if (action === 'avatar' || action === 'banner') {
    return { [action]: normalizeImage(body.image, config) };
  }
  if (action === 'nickname' && typeof body.nickname === 'string') {
    const nick = body.nickname.trim();
    if (nick.length > 32) throw profileError('Use a nickname of up to 32 characters.');
    return { nick: nick || null };
  }
  if (action === 'bio' && typeof body.bio === 'string') {
    const bio = body.bio.trim();
    if (bio.length > 190) throw profileError('Use a server bio of up to 190 characters.');
    return { bio: bio || null };
  }
  throw profileError('Invalid server profile update.');
}

async function updateServerProfile(client, guild, config, action, body, actorId) {
  if (!guild || guild.id !== config.guildId || !body || typeof body !== 'object') {
    throw profileError('Invalid server profile request.');
  }
  if (pendingEdits.has(guild.id)) throw profileError('A profile update is already in progress for this server.', 409);
  pendingEdits.add(guild.id);
  try {
    const changes = await buildChanges(action, body, config);
    let updated;
    try {
      updated = await guild.members.editMe({ ...changes, reason: `Bean dashboard profile edit by ${actorId}` });
    } catch (error) {
      if (error.status === 429) throw profileError('Discord is limiting profile changes. Try again later.', 429);
      if (error.code === 50013 && Object.hasOwn(changes, 'nick')) {
        throw profileError('Give Bean the Change Nickname permission in this server and try again.', 403);
      }
      throw profileError(error.rawError?.message || 'Discord could not update this server profile.');
    }
    if (Object.hasOwn(changes, 'bio')) {
      await saveBio(config, changes.bio).catch(() => {
        throw profileError('Discord updated the server profile, but Bean could not save the bio preview.', 500);
      });
    }
    return await getServerProfile(client, guild, config, updated);
  } finally {
    pendingEdits.delete(guild.id);
  }
}

module.exports = { getSessionBotIdentity, getServerProfile, updateServerProfile, getProfileStorageInfo, readDefaultArtwork };
