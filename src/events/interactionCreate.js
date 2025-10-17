const { Events } = require('discord.js');

module.exports = {
  name: Events.InteractionCreate,
  async execute(interaction) {
    // Slash commands
    if (interaction.isChatInputCommand()) {
      const command = interaction.client.commands.get(interaction.commandName);
      if (!command) {
        return interaction.reply({ content: '❌ Comando no encontrado.', ephemeral: true });
      }

      try {
        await command.execute(interaction);
      } catch (error) {
        console.error(`[ERROR] Slash command: ${error}`);
        await interaction.reply({ content: '⚠️ Ocurrió un error al ejecutar el comando.', ephemeral: true });
      }
    }

    // Component interactions (buttons, select menus, modals)
    else if (interaction.isButton() || interaction.isStringSelectMenu() || interaction.isModalSubmit()) {
      const handler = interaction.client.components?.get(interaction.customId);
      if (!handler) {
        return interaction.reply({ content: '❌ Componente no reconocido.', ephemeral: true });
      }

      try {
        await handler(interaction);
      } catch (error) {
        console.error(`[ERROR] Component: ${error}`);
        await interaction.reply({ content: '⚠️ Error al procesar la interacción.', ephemeral: true });
      }
    }
  },
};