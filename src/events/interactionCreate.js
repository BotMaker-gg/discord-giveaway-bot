// Generated with BotMaker.gg — AI-Powered Discord Bot Builder
// https://botmaker.gg

import { get, run } from '../db.js';

export const name = 'interactionCreate';
export const once = false;

export async function execute(interaction) {
  // Handle slash commands
  if (interaction.isChatInputCommand()) {
    const command = interaction.client.commands.get(interaction.commandName);
    if (!command) return;

    try {
      await command.execute(interaction);
    } catch (error) {
      console.error(`Error executing /${interaction.commandName}:`, error);
      const reply = { content: 'There was an error executing this command.', ephemeral: true };
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(reply);
      } else {
        await interaction.reply(reply);
      }
    }
  }

  // Handle button interactions for giveaway entries
  if (interaction.isButton() && interaction.customId.startsWith('giveaway_enter_')) {
    const giveawayId = interaction.customId.split('_')[2];
    
    try {
      const giveaway = get('SELECT * FROM giveaways WHERE id = ? AND ended = 0', giveawayId);
      if (!giveaway) {
        return interaction.reply({ content: '❌ This giveaway no longer exists or has ended.', ephemeral: true });
      }

      if (giveaway.guild_id !== interaction.guildId) {
        return interaction.reply({ content: '❌ Invalid giveaway.', ephemeral: true });
      }

      const entries = JSON.parse(giveaway.entries || '[]');
      
      if (entries.includes(interaction.user.id)) {
        return interaction.reply({ content: '⚠️ You are already entered in this giveaway!', ephemeral: true });
      }

      entries.push(interaction.user.id);
      run('UPDATE giveaways SET entries = ? WHERE id = ?', JSON.stringify(entries), giveawayId);

      await interaction.reply({ 
        content: `✅ You've been entered into the giveaway! Good luck! (${entries.length} ${entries.length === 1 ? 'entry' : 'entries'} total)`, 
        ephemeral: true 
      });

    } catch (error) {
      console.error('Error handling giveaway entry:', error);
      await interaction.reply({ content: '❌ Failed to enter giveaway. Please try again.', ephemeral: true });
    }
  }
}