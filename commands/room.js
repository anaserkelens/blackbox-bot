const { MessageFlags, SlashCommandBuilder } = require('discord.js');

const { config } = require('../utils/config');
const { controlTempVoiceRoom, getOwnedRoom } = require('../utils/tempVoiceRooms');
const { buildRoomPanel, roomControlError, updateRoomDM } = require('../utils/tempVoicePanel');

const data = new SlashCommandBuilder()
  .setName('room')
  .setDescription('Control your temporary voice room.')
  .addSubcommand((subcommand) =>
    subcommand.setName('panel').setDescription('Open your voice room controls privately.'),
  )
  .addSubcommand((subcommand) =>
    subcommand
      .setName('limit')
      .setDescription('Set how many members can join your temporary voice room.')
      .addIntegerOption((option) =>
        option
          .setName('members')
          .setDescription('Maximum members, or 0 for unlimited.')
          .setMinValue(0)
          .setMaxValue(99)
          .setRequired(true),
      ),
  )
  .setDMPermission(false);

async function execute(interaction) {
  if (!interaction.inGuild()) {
    await interaction.reply({
      content: 'Room controls can only be used inside the server.',
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  await interaction.deferReply({ flags: MessageFlags.Ephemeral });
  const channelId = interaction.guild.voiceStates.cache.get(interaction.user.id)?.channelId;
  if (!channelId) return interaction.editReply('Join your temporary voice room to use its controls.');

  const args = [interaction.client, config, interaction.guildId, interaction.user.id, channelId];
  if (interaction.options.getSubcommand() === 'panel') {
    const owner = await getOwnedRoom(...args);
    if (!owner.channel) return interaction.editReply(roomControlError(owner.status));
    return interaction.editReply(buildRoomPanel(owner.room, owner.channel));
  }

  const limit = interaction.options.getInteger('members', true);
  const result = await controlTempVoiceRoom(...args, 'limit', limit);
  if (!result.channel) return interaction.editReply(roomControlError(result.status));
  await interaction.editReply(limit === 0
    ? `<#${channelId}> is now unlimited.`
    : `<#${channelId}> is now limited to ${limit} member${limit === 1 ? '' : 's'}.`);
  if (result.status === 'updated') {
    await updateRoomDM(interaction.client, result.room, buildRoomPanel(result.room, result.channel));
  }
}

module.exports = { data, execute };
