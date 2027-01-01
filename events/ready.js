const { Events } = require('discord.js');

const { restoreBeanArtworkOnce } = require('../scripts/restore-bean-artwork');
const { config } = require('../utils/config');
const { getModerationCasesStorageInfo } = require('../utils/moderationCases');
const { getProtectionStorageInfo } = require('../utils/beanProtection');
const { startPresenceRotation } = require('../utils/presenceManager');
const { getPresenceSettingsStorageInfo, loadPresenceSettings } = require('../utils/presenceSettings');
const { getTempVoiceStorageInfo } = require('../utils/tempVoiceRooms');
const { colors, sendStructuredLog } = require('../utils/structuredLog');
const { syncCommandsForClient } = require('../utils/syncCommands');

const name = Events.ClientReady;
const once = true;

async function execute(client) {
  console.log(`Logged in as ${client.user.tag}`);

  try {
    const status = await restoreBeanArtworkOnce(client.user, config);
    if (status === 'restored') console.log('Restored Bean’s original global avatar and banner.');
    if (status === 'no-storage') console.warn('No persistent storage for the one-time restore. Run node scripts/restore-bean-artwork.js once in the bot environment.');
    if (status === 'pending') console.warn('Bean artwork restore already started. Check the account images before retrying.');
  } catch (error) {
    console.error('Bean artwork restore failed:', error.status || error.code || error.message);
  }

  const presenceStorage = getPresenceSettingsStorageInfo(config);
  const moderationCasesStorage = getModerationCasesStorageInfo(config);
  const tempVoiceStorage = getTempVoiceStorageInfo(config);
  const protectionStorage = getProtectionStorageInfo(config);
  let presence;

  console.log(
    `Moderation case storage: ${moderationCasesStorage.filePath} (${moderationCasesStorage.persistent ? 'persistent' : 'ephemeral'}, ${moderationCasesStorage.source}).`,
  );

  if (!moderationCasesStorage.persistent) {
    console.warn('Moderation cases will reset after Railway redeploys unless a persistent volume is attached.');
  }

  try {
    presence = await loadPresenceSettings(config);
    console.log(
      `Presence settings storage: ${presenceStorage.filePath} (${presenceStorage.persistent ? 'persistent' : 'ephemeral'}, ${presenceStorage.source}).`,
    );

    if (!presenceStorage.persistent) {
      console.warn('Presence settings will reset after Railway redeploys unless a persistent volume is attached.');
    }
  } catch (error) {
    console.error(`Failed to load presence settings from ${presenceStorage.filePath}:`, error);
  }

  startPresenceRotation(client, presence);

  await sendStructuredLog(client, config.channels.operationLog, {
    title: 'Bot Online',
    emoji: '🟢',
    color: colors.success,
    summary: `**${client.user.tag}** connected and is ready.`,
    thumbnailUrl: client.user.displayAvatarURL({ size: 256 }),
    referenceId: `STARTUP-${Date.now()}`,
    fields: [
      { name: 'Bot User', value: `${client.user}\n-# ID: \`${client.user.id}\`` },
      { name: 'Guilds', value: client.guilds.cache.size.toLocaleString() },
      { name: 'Loaded Commands', value: client.commands.size.toLocaleString() },
      { name: 'Node.js', value: process.version },
      { name: 'Automatic Command Sync', value: config.autoRegisterCommands ? 'Enabled' : 'Disabled' },
      { name: 'Presence Storage', value: `${presenceStorage.persistent ? 'Persistent' : 'Ephemeral'} via ${presenceStorage.source}` },
      { name: 'Moderation Case Storage', value: `${moderationCasesStorage.persistent ? 'Persistent' : 'Ephemeral'} via ${moderationCasesStorage.source}` },
      { name: 'Temporary Voice Storage', value: `${tempVoiceStorage.persistent ? 'Persistent' : 'Ephemeral'} via ${tempVoiceStorage.source}` },
      { name: 'Bean Protection Storage', value: `${protectionStorage.persistent ? 'Persistent' : 'Ephemeral'} via ${protectionStorage.source}` },
    ],
  }).catch((error) => console.error('Failed to send startup operation log:', error));

  if (!config.autoRegisterCommands) {
    console.log('Automatic slash command registration is disabled.');
    return;
  }

  try {
    const result = await syncCommandsForClient(client);
    console.log(
      `Synced ${result.count} ${result.scope} slash commands${result.guildId ? ` for ${result.guildId}` : ''}.`,
    );
  } catch (error) {
    console.error('Failed to sync slash commands on startup:', error);
  }
}

module.exports = { name, once, execute };
