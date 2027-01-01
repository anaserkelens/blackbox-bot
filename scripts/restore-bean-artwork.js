const fs = require('node:fs/promises');
const path = require('node:path');
const { getDashboardSettingsStorageInfo } = require('../utils/dashboardSettings');
const { readDefaultArtwork } = require('../utils/serverProfile');

// One-time repair of the account affected by the old global profile editor.
// Never apply this to another installation of the bot or a guild member.
function isBean(user, config) {
  return user.bot && user.username === 'Bean' && user.discriminator === '2164'
    && (!config.clientId || config.clientId === user.id);
}

async function originalImages() {
  const [avatar, banner] = await Promise.all(['avatar', 'banner'].map(readDefaultArtwork));
  return { avatar, banner };
}

async function restoreBeanArtworkOnce(user, config) {
  if (!isBean(user, config) || config.isAdditionalGuild) return 'skipped';
  const storage = getDashboardSettingsStorageInfo(config);
  const directory = config.dashboard.railwayVolumeMountPath
    || (storage.persistent && path.dirname(storage.filePath))
    || (config.dashboard.savedMessagesPath && path.dirname(config.dashboard.savedMessagesPath));
  if (!directory) return 'no-storage';

  const receipt = path.join(directory, `bean-artwork-restored-${user.id}.json`);
  await fs.mkdir(directory, { recursive: true });
  try {
    // Reserve the repair before sending it, including during overlapping deployments.
    await fs.writeFile(receipt, JSON.stringify({ status: 'pending' }), { flag: 'wx' });
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    const saved = JSON.parse(await fs.readFile(receipt, 'utf8'));
    return saved.status === 'restored' ? 'already-restored' : 'pending';
  }

  let updated;
  try {
    updated = await user.edit(await originalImages());
  } catch (error) {
    await fs.unlink(receipt);
    throw error;
  }
  await fs.writeFile(receipt, JSON.stringify({
    status: 'restored', restoredAt: new Date().toISOString(),
    avatar: updated.avatar, banner: updated.banner,
  }));
  return 'restored';
}

// For deployments without persistent storage, run once in the bot environment.
// Do not start a second gateway connection or re-register any commands.
if (require.main === module) {
  const { REST, Routes } = require('discord.js');
  const { config } = require('../utils/config');
  const rest = new REST({ version: '10' }).setToken(config.discordToken);
  (async () => {
    const user = await rest.get(Routes.user());
    if (!isBean(user, config)) throw new Error('Unexpected bot account.');
    await rest.patch(Routes.user(), { body: await originalImages() });
    console.log('Restored Bean’s original global avatar and banner.');
  })().catch((error) => {
    console.error('Bean artwork restore failed:', error.status || error.code || error.message);
    process.exitCode = 1;
  });
}

module.exports = { restoreBeanArtworkOnce };
