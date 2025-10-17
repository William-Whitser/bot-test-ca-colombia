const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('fire1')
    .setDescription('Fire-related commands')
    .addSubcommand(sub =>
      sub.setName('view')
        .setDescription('View a fire report by ID')
        .addStringOption(opt =>
          opt.setName('id')
            .setDescription('Unique report ID')
            .setRequired(true)
        )
    ),
  async execute(interaction) {
    require('../../handlers/fire/fireView')(interaction);
  },
};