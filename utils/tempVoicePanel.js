const {
  ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder, LabelBuilder,
  ModalBuilder, PermissionFlagsBits, TextInputBuilder, TextInputStyle, escapeMarkdown,
} = require('discord.js');

const panelColor = 0x8fa1be;

function getRoomAccess(channel) {
  const everyone = channel.permissionOverwrites.cache.get(channel.guild.id);
  return {
    locked: everyone?.deny.has(PermissionFlagsBits.Connect) ?? false,
    hidden: everyone?.deny.has(PermissionFlagsBits.ViewChannel) ?? false,
  };
}

function controlId(room, action) {
  return `bean-room:${room.guildId}:${room.channelId}:${action}`;
}

function buildRoomPanel(room, channel) {
  const { locked, hidden } = getRoomAccess(channel);
  const serverLock = locked && !Object.hasOwn(room.restore, 'Connect');
  const serverHide = hidden && !Object.hasOwn(room.restore, 'ViewChannel');
  const embed = new EmbedBuilder()
    .setColor(panelColor)
    .setAuthor({ name: `${channel.guild.name}  ·  Room settings`, iconURL: channel.guild.iconURL?.() || undefined })
    .setTitle(escapeMarkdown(channel.name))
    .setURL(`https://discord.com/channels/${room.guildId}/${room.channelId}`)
    .addFields(
      { name: 'Member limit', value: channel.userLimit ? String(channel.userLimit) : 'Unlimited', inline: true },
      { name: 'Joining', value: locked ? 'Locked' : 'Open', inline: true },
      { name: 'Visibility', value: hidden ? 'Hidden' : 'Visible', inline: true },
    )
    .setDescription('**Lock** stops new joins. **Hide** takes the room off the channel list. Both apply to @everyone and keep explicit role and member permissions.')
    .setFooter({ text: 'Controls work while you’re connected. Empty rooms close after 10 seconds.' });

  const button = (action, label, style = ButtonStyle.Secondary) => new ButtonBuilder()
    .setCustomId(controlId(room, action)).setLabel(label).setStyle(style);
  return {
    embeds: [embed],
    components: [
      new ActionRowBuilder().addComponents(
        button('rename', 'Rename', ButtonStyle.Primary),
        button('limit', 'Member limit', ButtonStyle.Primary),
        button('refresh', 'Refresh'),
      ),
      new ActionRowBuilder().addComponents(
        button(locked ? 'unlock' : 'lock', serverLock ? 'Locked by server' : locked ? 'Unlock' : 'Lock')
          .setDisabled(serverLock),
        button(hidden ? 'show' : 'hide', serverHide ? 'Hidden by server' : hidden ? 'Show' : 'Hide')
          .setDisabled(serverHide),
      ),
    ],
    allowedMentions: { parse: [] },
  };
}

function buildRoomModal(room, channel, action) {
  const rename = action === 'rename';
  const input = new TextInputBuilder()
    .setCustomId('value')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setMaxLength(rename ? 100 : 2)
    .setValue(rename ? channel.name : String(channel.userLimit || 0));
  const field = new LabelBuilder()
    .setLabel(rename ? 'Room name' : 'Maximum members')
    .setDescription(rename ? 'Choose a name up to 100 characters.' : 'Enter 1 to 99, or 0 for unlimited.')
    .setTextInputComponent(input);
  return new ModalBuilder()
    .setCustomId(controlId(room, action))
    .setTitle(rename ? 'Rename your room' : 'Set the member limit')
    .addLabelComponents(field);
}

function closedRoomPanel() {
  return {
    embeds: [new EmbedBuilder().setColor(panelColor).setTitle('Voice room closed')
      .setDescription('Join the create lobby again to start a new room.')],
    components: [],
    allowedMentions: { parse: [] },
  };
}

async function updateRoomDM(client, room, payload) {
  if (!room.panelMessageId) return;
  try {
    const dm = await client.users.createDM(room.ownerId);
    await dm.messages.edit(room.panelMessageId, payload);
  } catch (error) {
    // A deleted DM or a member who blocks Bean must never block room cleanup.
    if (![10003, 10008, 50007].includes(error.code)) {
      console.warn('Could not update the temporary room panel:', error.message);
    }
  }
}

function roomControlError(status) {
  return {
    not_tracked: 'This room is no longer tracked by Bean. Join the create lobby to start a new one.',
    not_owner: 'Only the creator of this room can use these controls.',
    disconnected: 'Rejoin your temporary voice room to use these controls.',
    unavailable: 'Bean can’t access that voice room right now.',
    invalid_name: 'Choose a room name with 1 to 100 visible characters.',
    invalid_limit: 'Enter a whole number from 0 to 99. Use 0 for unlimited.',
    restricted: 'This restriction was set outside the panel. Bean will leave it in place.',
    busy: 'A change is already in progress. Try again in a moment.',
  }[status] || 'Bean couldn’t change this room. Ask a moderator to check its channel permissions.';
}

module.exports = {
  buildRoomPanel, buildRoomModal, closedRoomPanel, getRoomAccess, updateRoomDM, roomControlError,
};
