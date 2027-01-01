const { ComponentType, Events, MessageFlags, PermissionFlagsBits } = require('discord.js');

const { recordActivity } = require('../utils/activityFeed');
const { resolveQuarantineReview } = require('../utils/beanProtection');
const { config } = require('../utils/config');
const { runWithGuild } = require('../utils/guildContext');
const { canUseModerationCommand } = require('../utils/moderationActions');
const { controlTempVoiceRoom, getOwnedRoom } = require('../utils/tempVoiceRooms');
const { buildRoomModal, buildRoomPanel, closedRoomPanel, roomControlError, updateRoomDM } = require('../utils/tempVoicePanel');

const name = Events.InteractionCreate;

async function execute(interaction) {
  // Only the room controls can come from DMs. All other routes stay guild-only.
  if (interaction.customId?.startsWith('bean-room:')) {
    await handleRoomControl(interaction).catch(async (error) => {
      console.error('Temporary voice control failed:', error.message);
      await replyToRoomOwner(interaction, roomControlError('failed')).catch(() => null);
    });
    return;
  }
  if (!interaction.guildId || interaction.guildId !== config.guildId) return;
  if (interaction.isButton() && interaction.customId.startsWith('bean-quarantine:')) {
    await handleQuarantineReviewButton(interaction);
    return;
  }

  if (!interaction.isChatInputCommand() && !interaction.isUserContextMenuCommand()) {
    return;
  }

  const command = interaction.client.commands.get(interaction.commandName);

  if (!command) {
    await interaction.reply({
      content: 'That command is not available right now.',
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  if (interaction.guildId && interaction.user && !interaction.user.bot) {
    await recordActivity(config, {
      type: 'interaction',
      title: interaction.isChatInputCommand() ? `/${interaction.commandName}` : interaction.commandName,
      summary: `${interaction.member?.displayName || interaction.user.globalName || interaction.user.username} used a Bean command.`,
      referenceId: `INTERACTION-${interaction.id}`,
      memberId: interaction.user.id,
      memberName: interaction.member?.displayName || interaction.user.globalName || interaction.user.username,
      guildId: interaction.guildId,
      action: 'command',
      visibleInFeed: false,
      metadata: {
        commandName: interaction.commandName,
        commandType: interaction.isChatInputCommand() ? 'slash' : 'user-context',
        channelId: interaction.channelId || '',
      },
    }).catch((error) => console.error('Failed to record member interaction:', error));
  }

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error(`Error while running /${interaction.commandName}:`, error);

    const response = {
      content: 'Something went wrong while running that command.',
      flags: MessageFlags.Ephemeral,
    };

    if (interaction.replied || interaction.deferred) {
      await interaction.followUp(response);
    } else {
      await interaction.reply(response);
    }
  }
}

async function replyToRoomOwner(interaction, content) {
  const response = { content, flags: MessageFlags.Ephemeral, allowedMentions: { parse: [] } };
  if (interaction.deferred || interaction.replied) return interaction.followUp(response);
  return interaction.reply(response);
}

async function handleRoomControl(interaction) {
  const parsed = /^bean-room:(\d{17,20}):(\d{17,20}):(rename|limit|lock|unlock|hide|show|refresh|add|revoke)$/.exec(interaction.customId);
  const client = interaction.client;
  const guild = parsed && client.guilds.cache.get(parsed[1]);
  if (!guild || (interaction.guildId && interaction.guildId !== guild.id)
    || interaction.message?.author?.id !== client.user.id) {
    return replyToRoomOwner(interaction, roomControlError('unavailable'));
  }
  const [, guildId, channelId, action] = parsed;
  const form = ['rename', 'limit', 'add', 'revoke'].includes(action);
  const button = interaction.isButton();
  if (!button && !(form && interaction.isModalSubmit() && interaction.isFromMessage())) {
    return replyToRoomOwner(interaction, 'That room control is invalid.');
  }

  return runWithGuild(guildId, async () => {
    const args = [client, config, guildId, interaction.user.id, channelId];
    if (button && form) {
      const owner = await getOwnedRoom(...args);
      if (owner.status !== 'ready') return replyToRoomOwner(interaction, roomControlError(owner.status));
      return interaction.showModal(buildRoomModal(owner.room, owner.channel, action));
    }

    await interaction.deferUpdate();
    let value;
    if (form) {
      value = action === 'revoke' && interaction.fields.getField('value').type === ComponentType.StringSelect
        ? interaction.fields.getStringSelectValues('value')[0]
        : interaction.fields.getTextInputValue('value');
    }
    const result = await controlTempVoiceRoom(...args, action, value);
    if (result.status === 'not_tracked') return interaction.editReply(closedRoomPanel());
    if (!result.channel) return replyToRoomOwner(interaction, roomControlError(result.status));

    const panel = buildRoomPanel(result.room, result.channel);
    await interaction.editReply(panel);
    if (interaction.guildId && result.status === 'updated') await updateRoomDM(client, result.room, panel);
  }, guild.name);
}

async function handleQuarantineReviewButton(interaction) {
  if (!canUseModerationCommand(interaction, PermissionFlagsBits.ModerateMembers)) {
    await interaction.reply({
      content: 'You need moderation access to review quarantined members.',
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  const [, action, reviewId] = interaction.customId.split(':');

  if (!['release', 'timeout'].includes(action) || !reviewId) {
    await interaction.reply({
      content: 'That quarantine review action is invalid.',
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  await interaction.deferReply({ flags: MessageFlags.Ephemeral });

  try {
    const durationMs = action === 'timeout' ? 10 * 60 * 1000 : null;
    const review = await resolveQuarantineReview(interaction.client, config, {
      reviewId,
      action,
      actor: interaction.user,
      reason: action === 'release'
        ? `Released by ${interaction.user.tag || interaction.user.username} after Discord review.`
        : `Timed out by ${interaction.user.tag || interaction.user.username} after Discord review.`,
      durationMs,
    });
    const reference = review.resolution?.caseReference
      ? ` ${review.resolution.caseReference} was created.`
      : '';

    await interaction.editReply(
      action === 'release'
        ? `Released ${review.userTag || review.userId} from quarantine.`
        : `Timed out ${review.userTag || review.userId} for 10 minutes.${reference}`,
    );
  } catch (error) {
    await interaction.editReply(`Quarantine review failed: ${error.message}`);
  }
}

module.exports = { name, execute };
