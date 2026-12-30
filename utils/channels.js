async function fetchGuildChannel(client, channelId, guildId) {
  if (!guildId || !channelId) return null;
  const channel = client.channels.cache?.get(channelId)
    || await client.channels.fetch(channelId).catch(() => null);
  return channel && (channel.guildId || channel.guild?.id) === guildId ? channel : null;
}

async function fetchSendableChannel(client, channelId, guildId) {
  const channel = await fetchGuildChannel(client, channelId, guildId);

  if (!channel || typeof channel.isSendable !== 'function' || !channel.isSendable()) {
    return null;
  }

  return channel;
}

async function sendLog(client, channelId, payload, guildId) {
  const channel = await fetchSendableChannel(client, channelId, guildId);

  if (!channel) {
    return false;
  }

  await channel.send(payload);
  return true;
}

module.exports = {
  fetchGuildChannel,
  fetchSendableChannel,
  sendLog,
};
