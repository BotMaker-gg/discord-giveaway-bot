// Generated with BotMaker.gg — AI-Powered Discord Bot Builder
// https://botmaker.gg

import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import { get, run } from '../db.js';

export const data = new SlashCommandBuilder()
  .setName('gend')
  .setDescription('End a running giveaway and pick winners')
  .addIntegerOption(option =>
    option.setName('giveaway_id')
      .setDescription('The ID of the giveaway to end')
      .setRequired(true));

export async function execute(interaction) {
  const giveawayId = interaction.options.getInteger('giveaway_id');

  try {
    const giveaway = get('SELECT * FROM giveaways WHERE id = ? AND guild_id = ?', giveawayId, interaction.guildId);
    
    if (!giveaway) {
      return interaction.reply({ content: '❌ Giveaway not found in this server.', ephemeral: true });
    }

    if (giveaway.ended) {
      return interaction.reply({ content: '❌ This giveaway has already ended.', ephemeral: true });
    }

    if (giveaway.host_id !== interaction.user.id && !interaction.memberPermissions.has('ManageMessages')) {
      return interaction.reply({ content: '❌ Only the host or users with Manage Messages permission can end this giveaway.', ephemeral: true });
    }

    const entries = JSON.parse(giveaway.entries || '[]');
    
    if (entries.length === 0) {
      run('UPDATE giveaways SET ended = 1 WHERE id = ?', giveawayId);
      
      const embed = new EmbedBuilder()
        .setTitle('🎉 Giveaway Ended')
        .setDescription(`**Prize:** ${giveaway.prize}\n**Winner:** No valid entries`)
        .setColor('#FF6B6B')
        .setFooter({ text: `Giveaway ID: ${giveawayId}` })
        .setTimestamp();

      await interaction.reply({ embeds: [embed] });
      return;
    }

    // Pick winners
    const winnersCount = Math.min(giveaway.winners, entries.length);
    const winners = [];
    const availableEntries = [...entries];

    for (let i = 0; i < winnersCount; i++) {
      const randomIndex = Math.floor(Math.random() * availableEntries.length);
      winners.push(availableEntries.splice(randomIndex, 1)[0]);
    }

    run('UPDATE giveaways SET ended = 1 WHERE id = ?', giveawayId);

    const winnersText = winners.map(id => `<@${id}>`).join(', ');
    
    const embed = new EmbedBuilder()
      .setTitle('🎉 Giveaway Ended!')
      .setDescription(`**Prize:** ${giveaway.prize}\n**${winners.length > 1 ? 'Winners' : 'Winner'}:** ${winnersText}`)
      .setColor('#00FF00')
      .setFooter({ text: `Giveaway ID: ${giveawayId} | ${entries.length} total entries` })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });

  } catch (error) {
    console.error('Error ending giveaway:', error);
    await interaction.reply({ content: '❌ Failed to end giveaway. Please try again.', ephemeral: true });
  }
}