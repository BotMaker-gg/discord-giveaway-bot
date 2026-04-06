// Generated with BotMaker.gg — AI-Powered Discord Bot Builder
// https://botmaker.gg

import { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import { run, get } from '../db.js';

// Create giveaways table
run(`CREATE TABLE IF NOT EXISTS giveaways (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  guild_id TEXT NOT NULL,
  channel_id TEXT NOT NULL,
  message_id TEXT,
  host_id TEXT NOT NULL,
  prize TEXT NOT NULL,
  winners INTEGER NOT NULL,
  end_time INTEGER NOT NULL,
  entries TEXT DEFAULT '[]',
  ended BOOLEAN DEFAULT 0,
  created_at INTEGER DEFAULT (strftime('%s', 'now'))
)`);

export const data = new SlashCommandBuilder()
  .setName('gstart')
  .setDescription('Start a giveaway')
  .addStringOption(option =>
    option.setName('time')
      .setDescription('Duration (30s, 5m, 2h, 1d)')
      .setRequired(true))
  .addIntegerOption(option =>
    option.setName('winners')
      .setDescription('Number of winners')
      .setRequired(true)
      .setMinValue(1))
  .addStringOption(option =>
    option.setName('prize')
      .setDescription('What are you giving away?')
      .setRequired(true));

export async function execute(interaction) {
  const timeStr = interaction.options.getString('time');
  const winners = interaction.options.getInteger('winners');
  const prize = interaction.options.getString('prize');

  // Parse time duration
  const timeMatch = timeStr.match(/^(\d+)([smhd])$/);
  if (!timeMatch) {
    return interaction.reply({ content: '❌ Invalid time format! Use: 30s, 5m, 2h, or 1d', ephemeral: true });
  }

  const [, amount, unit] = timeMatch;
  const multipliers = { s: 1000, m: 60000, h: 3600000, d: 86400000 };
  const duration = parseInt(amount) * multipliers[unit];
  const endTime = Date.now() + duration;

  try {
    // Create giveaway in database
    const result = run(`INSERT INTO giveaways 
      (guild_id, channel_id, host_id, prize, winners, end_time) 
      VALUES (?, ?, ?, ?, ?, ?)`,
      interaction.guildId, interaction.channelId, interaction.user.id, prize, winners, endTime
    );

    const giveawayId = result.lastInsertRowid;

    // Create giveaway embed
    const embed = new EmbedBuilder()
      .setTitle('🎉 GIVEAWAY! 🎉')
      .setDescription(`**Prize:** ${prize}\n**Winners:** ${winners}\n**Hosted by:** ${interaction.user}`)
      .addFields({ name: 'Ends', value: `<t:${Math.floor(endTime / 1000)}:R>`, inline: true })
      .setColor('#FF6B6B')
      .setFooter({ text: `Giveaway ID: ${giveawayId} | React with 🎉 to enter!` })
      .setTimestamp(endTime);

    const button = new ActionRowBuilder()
      .addComponents(
        new ButtonBuilder()
          .setCustomId(`giveaway_enter_${giveawayId}`)
          .setLabel('🎉 Enter Giveaway')
          .setStyle(ButtonStyle.Primary)
      );

    const message = await interaction.reply({ embeds: [embed], components: [button], fetchReply: true });

    // Update with message ID
    run('UPDATE giveaways SET message_id = ? WHERE id = ?', message.id, giveawayId);

    // Set timeout to end giveaway
    setTimeout(() => endGiveaway(giveawayId, interaction.client), duration);

  } catch (error) {
    console.error('Error creating giveaway:', error);
    await interaction.reply({ content: '❌ Failed to create giveaway. Please try again.', ephemeral: true });
  }
}

async function endGiveaway(giveawayId, client) {
  try {
    const giveaway = get('SELECT * FROM giveaways WHERE id = ? AND ended = 0', giveawayId);
    if (!giveaway) return;

    const entries = JSON.parse(giveaway.entries || '[]');
    const guild = client.guilds.cache.get(giveaway.guild_id);
    const channel = guild?.channels.cache.get(giveaway.channel_id);
    
    if (!channel) return;

    let winnersText = 'No valid entries';
    if (entries.length > 0) {
      const winnersCount = Math.min(giveaway.winners, entries.length);
      const winners = [];
      const availableEntries = [...entries];

      for (let i = 0; i < winnersCount; i++) {
        const randomIndex = Math.floor(Math.random() * availableEntries.length);
        winners.push(availableEntries.splice(randomIndex, 1)[0]);
      }
      winnersText = winners.map(id => `<@${id}>`).join(', ');
    }

    run('UPDATE giveaways SET ended = 1 WHERE id = ?', giveawayId);

    const embed = new EmbedBuilder()
      .setTitle('🎉 GIVEAWAY ENDED! 🎉')
      .setDescription(`**Prize:** ${giveaway.prize}\n**${entries.length > 0 ? 'Winner(s)' : 'Winner'}:** ${winnersText}`)
      .setColor('#00FF00')
      .setFooter({ text: `Giveaway ID: ${giveawayId} | ${entries.length} total entries` })
      .setTimestamp();

    if (giveaway.message_id) {
      const message = await channel.messages.fetch(giveaway.message_id).catch(() => null);
      if (message) {
        await message.edit({ embeds: [embed], components: [] });
      }
    }
  } catch (error) {
    console.error('Error ending giveaway:', error);
  }
}