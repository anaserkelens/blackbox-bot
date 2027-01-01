const {
  ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder, LabelBuilder,
  ModalBuilder, PermissionFlagsBits, StringSelectMenuBuilder, TextInputBuilder, TextInputStyle, escapeMarkdown,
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
  const canAdd = locked && !serverLock;
  const guestIds = Object.keys(room.guests || {});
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
    .setDescription(serverLock
      ? 'This server controls who can join. Guest access is unavailable while the server lock is in place.'
      : canAdd
        ? 'Use **Add member** to let someone see and join this locked room, even when hidden. Bean won’t message them.'
        : '**Lock** stops new joins and lets you add guests by ID. **Hide** removes the room from the channel list. Explicit permissions still apply.')
    .setFooter({ text: 'Controls work while you’re connected. Empty rooms close after 10 seconds.' });

  if (guestIds.length) {
    // Keep the DM compact. Mentions render as names without notifying anyone.
    const list = guestIds.slice(-10).map((id) => `<@${id}>`);
    if (guestIds.length > list.length) list.unshift(`+${guestIds.length - list.length} more`);
    embed.addFields({ name: `Guest access · ${guestIds.length}`, value: list.join('  ·  ') });
  }

  const button = (action, label, style = ButtonStyle.Secondary) => new ButtonBuilder()
    .setCustomId(controlId(room, action)).setLabel(label).setStyle(style);
  const access = new ActionRowBuilder().addComponents(
    button(locked ? 'unlock' : 'lock', serverLock ? 'Locked by server' : locked ? 'Unlock' : 'Lock')
      .setDisabled(serverLock),
    button(hidden ? 'show' : 'hide', serverHide ? 'Hidden by server' : hidden ? 'Show' : 'Hide')
      .setDisabled(serverHide),
  );
  const components = [
    new ActionRowBuilder().addComponents(
      button('rename', 'Rename', ButtonStyle.Primary),
      button('limit', 'Member limit', ButtonStyle.Primary),
      button('refresh', 'Refresh'),
    ),
    access,
  ];
  if (canAdd || guestIds.length) {
    const guests = new ActionRowBuilder();
    if (canAdd) guests.addComponents(button('add', 'Add member', ButtonStyle.Success));
    if (guestIds.length) guests.addComponents(button('revoke', 'Revoke access'));
    components.push(guests);
  }
  return {
    embeds: [embed],
    components,
    allowedMentions: { parse: [] },
  };
}

function buildRoomModal(room, channel, action) {
  if (action === 'add' || action === 'revoke') {
    const revoke = action === 'revoke';
    const ids = Object.keys(room.guests || {});
    const field = new LabelBuilder();
    // Discord limits a string select to 25 options. Larger lists use the same ID form as Add.
    if (revoke && ids.length && ids.length <= 25) {
      field.setLabel('Choose a guest')
        .setStringSelectMenuComponent(new StringSelectMenuBuilder()
          .setCustomId('value')
          .setPlaceholder('Select a member')
          .addOptions(ids.map((id) => ({
            label: channel.guild.members.cache.get(id)?.displayName || 'Member',
            description: id, value: id,
          }))));
    } else {
      field.setLabel('Discord user ID')
        .setTextInputComponent(new TextInputBuilder().setCustomId('value')
          .setStyle(TextInputStyle.Short).setRequired(true).setMaxLength(32)
          .setPlaceholder('Paste a user ID or mention'));
    }
    field.setDescription(revoke
      ? 'Removes the guest permission only. Anyone already in the room stays connected.'
      : 'Right-click a member and choose Copy User ID. Enable Developer Mode if that option is missing.');
    return new ModalBuilder().setCustomId(controlId(room, action))
      .setTitle(revoke ? 'Revoke guest access' : 'Add a member').addLabelComponents(field);
  }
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
    lock_required: 'Lock your room with Bean before adding a guest.',
    invalid_guest: 'Paste a Discord user ID or a single member mention.',
    unknown_guest: 'That user is not a member of this server.',
    guest_owner: 'You already own this room.',
    guest_bot: 'Only people can be added as guests.',
    guest_restricted: 'Bean can’t add this member because of server or channel restrictions.',
    guest_exists: 'That member already has access to this room.',
    guest_missing: 'That member is not on this room’s guest list.',
    restricted: 'This restriction was set outside the panel. Bean will leave it in place.',
    busy: 'A change is already in progress. Try again in a moment.',
  }[status] || 'Bean couldn’t change this room. Ask a moderator to check its channel permissions.';
}

module.exports = {
  buildRoomPanel, buildRoomModal, closedRoomPanel, getRoomAccess, updateRoomDM, roomControlError,
};
