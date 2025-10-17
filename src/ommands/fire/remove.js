const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('fire2')
    .setDescription('Fire-related commands')
    .addSubcommand(sub =>
      sub.setName('remove')
        .setDescription('Delete a fire report')
        .addStringOption(opt =>
          opt.setName('id')
            .setDescription('Report ID to delete')
            .setRequired(true)
        )
    ),
  async execute(interaction) {
    require('../../handlers/fire/fireRemove')(interaction);
  },
};