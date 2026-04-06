// Generated with BotMaker.gg — AI-Powered Discord Bot Builder
// https://botmaker.gg

import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import { get, run } from '../db.js';

export const data = new SlashCommandBuilder()
  .setName('greroll')
  .setDescription('Reroll winners for an ended giveaway')
  .addIntegerOption(option =>
    option.setName('giveaway_id')
      .setDescription('The ID of the giveaway to reroll')
      .setRequired(true));

export async function execute(interaction) {
  const giveawayId = interaction.options.getInteger('giveaway_id');

  try {
    const giveaway = get('SELECT * FROM giveaways WHERE id = ? AND guild_id = ?', giveawayId, interaction.guildId);
    
    if (!giveaway) {
      return interaction.reply({ content: '❌ Giveaway not found in this server.', ephemeral: true });
    }

    if (!giveaway.ended) {
      return interaction.reply({ content: '❌ This giveaway is still running. End it first with `/gend`.', ephemeral: true });
    }

    if (giveaway.host_id !== interaction.user.id && !interaction.memberPermissions.has('ManageMessages')) {
      return interaction.reply({ content: '❌ Only the host or users with Manage Messages permission can reroll this giveaway.', ephemeral: true });
    }

    const entries = JSON.parse(giveaway.entries || '[]');
    
    if (entries.length === 0) {
      return interaction.reply({ content: '❌ No entries to reroll from.', ephemeral: true });
    }

    // Pick new winners
    const winnersCount = Math.min(giveaway.winners, entries.length);
    const winners = [];
    const availableEntries = [...entries];

    for (let i = 0; i < winnersCount; i++) {
      const randomIndex = Math.floor(Math.random() * availableEntries.length);
      winners.push(availableEntries.splice(randomIndex, 1)[0]);
    }

    const winnersText = winners.map(id => `<@${id}>`).join(', ');
    
    const embed = new EmbedBuilder()
      .setTitle('🎲 Giveaway Rerolled!')
      .setDescription(`**Prize:** ${giveaway.prize}\n**New ${winners.length > 1 ? 'Winners' : 'Winner'}:** ${winnersText}`)
      .setColor('#9B59B6')
      .setFooter({ text: `Giveaway ID: ${giveawayId} | Rerolled by ${interaction.user.tag}` })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });

  } catch (error) {
    console.error('Error rerolling giveaway:', error);
    await interaction.reply({ content: '❌ Failed to reroll giveaway. Please try again.', ephemeral: true });
  }
}