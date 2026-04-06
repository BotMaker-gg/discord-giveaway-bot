// Generated with BotMaker.gg — AI-Powered Discord Bot Builder
// https://botmaker.gg

import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
  .setName('ghelp')
  .setDescription('Shows available giveaway commands');

export async function execute(interaction) {
  const embed = new EmbedBuilder()
    .setTitle('🎉 Giveaway Bot Commands')
    .setDescription('Here are all the available giveaway commands:')
    .addFields(
      { name: '/ghelp', value: 'Shows this help message', inline: true },
      { name: '/gabout', value: 'Shows bot information', inline: true },
      { name: '/ginvite', value: 'Get bot invite link', inline: true },
      { name: '/gstart', value: 'Start a giveaway\n`/gstart 30s 2 Steam Code`', inline: false },
      { name: '/gend', value: 'End a running giveaway\n`/gend <giveaway_id>`', inline: true },
      { name: '/gdelete', value: 'Delete a giveaway\n`/gdelete <giveaway_id>`', inline: true },
      { name: '/glist', value: 'List all running giveaways', inline: true },
      { name: '/greroll', value: 'Reroll giveaway winner\n`/greroll <giveaway_id>`', inline: false },
      { name: '/gsettings', value: 'Manage bot settings\n`/gsettings show` or `/gsettings set`', inline: false }
    )
    .setColor('#FF6B6B')
    .setFooter({ text: 'Use /gstart to create your first giveaway!' })
    .setTimestamp();

  await interaction.reply({ embeds: [embed] });
}