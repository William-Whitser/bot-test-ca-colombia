const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('fire4')
    .setDescription('Fire-related commands')
    .addSubcommand(sub =>
      sub.setName('count')
        .setDescription('Count fire reports')
        .addStringOption(opt =>
          opt.setName('scope')
            .setDescription('Count for server or user')
            .setRequired(true)
            .addChoices(
              { name: 'Servidor', value: 'server' },
              { name: 'Usuario', value: 'user' }
            )
        )
    ),
  async execute(interaction) {
    require('../../handlers/Fire/Count')(interaction);
  },
};