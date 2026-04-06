// Generated with BotMaker.gg — AI-Powered Discord Bot Builder
// https://botmaker.gg

import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import { all } from '../db.js';

export const data = new SlashCommandBuilder()
  .setName('glist')
  .setDescription('List all running giveaways in this server');

export async function execute(interaction) {
  try {
    const giveaways = all(
      'SELECT * FROM giveaways WHERE guild_id = ? AND ended = 0 ORDER BY end_time ASC',
      interaction.guildId
    );

    if (giveaways.length === 0) {
      return interaction.reply({ content: '📭 No active giveaways in this server.', ephemeral: true });
    }

    const embed = new EmbedBuilder()
      .setTitle('🎉 Active Giveaways')
      .setColor('#FF6B6B')
      .setTimestamp();

    const giveawayList = giveaways.map(g => {
      const endTime = Math.floor(g.end_time / 1000);
      const entries = JSON.parse(g.entries || '[]').length;
      return `**ID ${g.id}:** ${g.prize}\n${g.winners} winner${g.winners > 1 ? 's' : ''} • ${entries} entries • Ends <t:${endTime}:R>`;
    }).join('\n\n');

    embed.setDescription(giveawayList);
    embed.setFooter({ text: `${giveaways.length} active giveaway${giveaways.length > 1 ? 's' : ''}` });

    await interaction.reply({ embeds: [embed] });

  } catch (error) {
    console.error('Error listing giveaways:', error);
    await interaction.reply({ content: '❌ Failed to list giveaways. Please try again.', ephemeral: true });
  }
}