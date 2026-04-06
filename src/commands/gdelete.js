// Generated with BotMaker.gg — AI-Powered Discord Bot Builder
// https://botmaker.gg

import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import { get, run } from '../db.js';

export const data = new SlashCommandBuilder()
  .setName('gdelete')
  .setDescription('Delete a giveaway without picking winners')
  .addIntegerOption(option =>
    option.setName('giveaway_id')
      .setDescription('The ID of the giveaway to delete')
      .setRequired(true));

export async function execute(interaction) {
  const giveawayId = interaction.options.getInteger('giveaway_id');

  try {
    const giveaway = get('SELECT * FROM giveaways WHERE id = ? AND guild_id = ?', giveawayId, interaction.guildId);
    
    if (!giveaway) {
      return interaction.reply({ content: '❌ Giveaway not found in this server.', ephemeral: true });
    }

    if (giveaway.host_id !== interaction.user.id && !interaction.memberPermissions.has('ManageMessages')) {
      return interaction.reply({ content: '❌ Only the host or users with Manage Messages permission can delete this giveaway.', ephemeral: true });
    }

    run('DELETE FROM giveaways WHERE id = ?', giveawayId);

    const embed = new EmbedBuilder()
      .setTitle('🗑️ Giveaway Deleted')
      .setDescription(`**Prize:** ${giveaway.prize}\n**Status:** Deleted without picking winners`)
      .setColor('#FF4444')
      .setFooter({ text: `Giveaway ID: ${giveawayId} | Deleted by ${interaction.user.tag}` })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });

  } catch (error) {
    console.error('Error deleting giveaway:', error);
    await interaction.reply({ content: '❌ Failed to delete giveaway. Please try again.', ephemeral: true });
  }
}