// Generated with BotMaker.gg — AI-Powered Discord Bot Builder
// https://botmaker.gg

import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
  .setName('gabout')
  .setDescription('Shows information about the giveaway bot');

export async function execute(interaction) {
  const embed = new EmbedBuilder()
    .setTitle('🎉 Giveaway Bot')
    .setDescription('A feature-rich Discord giveaway bot built for your server!')
    .addFields(
      { name: '📊 Features', value: '• Interactive giveaway creation\n• Button-based entry system\n• Multiple winner support\n• Automatic & manual ending\n• Winner rerolling', inline: false },
      { name: '⚙️ Commands', value: 'Use `/ghelp` to see all available commands', inline: true },
      { name: '🔗 Support', value: 'Built with Discord.js v14', inline: true },
      { name: '📈 Stats', value: `Serving ${interaction.client.guilds.cache.size} servers`, inline: true }
    )
    .setColor('#FF6B6B')
    .setThumbnail(interaction.client.user.displayAvatarURL())
    .setFooter({ text: 'Created with ❤️ for Discord communities' })
    .setTimestamp();

  await interaction.reply({ embeds: [embed] });
}