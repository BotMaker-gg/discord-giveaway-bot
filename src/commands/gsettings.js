// Generated with BotMaker.gg — AI-Powered Discord Bot Builder
// https://botmaker.gg

import { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { get, run } from '../db.js';

// Create settings table
run(`CREATE TABLE IF NOT EXISTS guild_settings (
  guild_id TEXT PRIMARY KEY,
  embed_color TEXT DEFAULT '#FF6B6B',
  entry_emoji TEXT DEFAULT '🎉',
  created_at INTEGER DEFAULT (strftime('%s', 'now'))
)`);

export const data = new SlashCommandBuilder()
  .setName('gsettings')
  .setDescription('Manage giveaway bot settings')
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
  .addSubcommand(subcommand =>
    subcommand
      .setName('show')
      .setDescription('Show current bot settings'))
  .addSubcommand(subcommand =>
    subcommand
      .setName('set')
      .setDescription('Update bot settings')
      .addStringOption(option =>
        option.setName('setting')
          .setDescription('Setting to change')
          .setRequired(true)
          .addChoices(
            { name: 'Color', value: 'color' },
            { name: 'Emoji', value: 'emoji' }
          ))
      .addStringOption(option =>
        option.setName('value')
          .setDescription('New value')
          .setRequired(true)));

export async function execute(interaction) {
  const subcommand = interaction.options.getSubcommand();

  if (subcommand === 'show') {
    const settings = get('SELECT * FROM guild_settings WHERE guild_id = ?', interaction.guildId);
    const color = settings?.embed_color || '#FF6B6B';
    const emoji = settings?.entry_emoji || '🎉';

    const embed = new EmbedBuilder()
      .setTitle('⚙️ Giveaway Settings')
      .setDescription('Current bot settings for this server:')
      .addFields(
        { name: 'Embed Color', value: color, inline: true },
        { name: 'Entry Emoji', value: emoji, inline: true },
        { name: 'Locale', value: 'English (Auto)', inline: true }
      )
      .setColor(color)
      .setFooter({ text: 'Use /gsettings set to change these values' });

    await interaction.reply({ embeds: [embed] });

  } else if (subcommand === 'set') {
    const setting = interaction.options.getString('setting');
    const value = interaction.options.getString('value');

    if (setting === 'color') {
      if (!/^#[0-9A-F]{6}$/i.test(value)) {
        return interaction.reply({ content: '❌ Invalid hex color! Use format: #FF6B6B', ephemeral: true });
      }
    }

    const column = setting === 'color' ? 'embed_color' : 'entry_emoji';
    
    run(`INSERT OR REPLACE INTO guild_settings (guild_id, ${column}) 
         VALUES (?, ?)`, interaction.guildId, value);

    const embed = new EmbedBuilder()
      .setTitle('✅ Settings Updated')
      .setDescription(`${setting === 'color' ? 'Embed color' : 'Entry emoji'} set to: ${value}`)
      .setColor(setting === 'color' ? value : '#00FF00');

    await interaction.reply({ embeds: [embed] });
  }
}