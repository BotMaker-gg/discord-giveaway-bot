// Generated with BotMaker.gg — AI-Powered Discord Bot Builder
// https://botmaker.gg

import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
  .setName('ginvite')
  .setDescription('Get the bot invite link to add to other servers');

export async function execute(interaction) {
  const clientId = interaction.client.user.id;
  const inviteUrl = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&permissions=2416308224&scope=bot%20applications.commands`;

  const embed = new EmbedBuilder()
    .setTitle('🎉 Invite Giveaway Bot')
    .setDescription(`Click the link below to add this bot to your server!`)
    .addFields(
      { name: '🔗 Invite Link', value: `[Add to Server](${inviteUrl})`, inline: false },
      { name: '✅ Required Permissions', value: '• Send Messages\n• Use Slash Commands\n• Embed Links\n• Read Message History', inline: false }
    )
    .setColor('#FF6B6B')
    .setThumbnail(interaction.client.user.displayAvatarURL())
    .setFooter({ text: 'Thank you for using our giveaway bot!' });

  await interaction.reply({ embeds: [embed], ephemeral: true });
}