const { Events } = require('discord.js');

const { config } = require('../utils/config');
const { forEachGuild } = require('../utils/guildContext');
const {
  getYouTubeUploadStateStorageInfo,
  runYouTubeUploadCheck,
} = require('../utils/youtubeUploadMonitor');

const checksInProgress = new Set();
const recentFeedErrors = new Map();

function setup(client) {
  client.once(Events.ClientReady, async () => {
    const storage = getYouTubeUploadStateStorageInfo(config);

    console.log(
      `YouTube upload state: ${storage.filePath} (${storage.persistent ? 'persistent' : 'ephemeral'}, ${storage.source}).`,
    );

    if (!storage.persistent) {
      console.warn('YouTube upload history will reset after redeploys unless a Railway volume is attached.');
    }

    await forEachGuild(client, () => checkForUploads(client));
    const timer = setInterval(
      () => forEachGuild(client, () => checkForUploads(client)).catch(console.error),
      config.youtubeMonitor.pollIntervalSeconds * 1000,
    );
    timer.unref();
  });
}

async function checkForUploads(client) {
  const guildId = config.guildId;
  if (checksInProgress.has(guildId) || !config.youtubeMonitor.enabled) {
    return;
  }

  checksInProgress.add(guildId);

  try {
    const result = await runYouTubeUploadCheck(client, config);

    if (result.initialized) {
      console.log(
        `YouTube upload monitor initialized ${result.initializedSources.length} channel(s) with ${result.videos.length} recent video(s).`,
      );
    }

    for (const video of result.announced) {
      console.log(
        `Announced YouTube upload from ${video.source.displayName}: ${video.title} (${video.id}).`,
      );
    }

    for (const source of result.checkedSources) {
      const key = guildId + ':' + source.channelId;
      if (recentFeedErrors.has(key)) {
        console.log(`YouTube feed recovered for ${source.displayName} (${source.channelId}).`);
        recentFeedErrors.delete(key);
      }
    }

    for (const error of result.errors) {
      const signature = `${error.channelId}:${error.message}`;
      const key = guildId + ':' + error.channelId;
      const previousError = recentFeedErrors.get(key);

      if (previousError === signature) {
        continue;
      }

      recentFeedErrors.set(key, signature);
      console.error(
        `YouTube feed check failed for ${error.displayName} (${error.channelId}): ${error.message}`,
      );
    }
  } catch (error) {
    console.error('Error checking YouTube uploads:', error);
  } finally {
    checksInProgress.delete(guildId);
  }
}

module.exports = { name: 'youtubeUploadMonitor', setup };
