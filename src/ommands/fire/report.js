const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('fire')
    .setDescription('Fire-related commands')
    .addSubcommand(sub =>
      sub.setName('report')
        .setDescription('Register a new fire incident')
        .addStringOption(opt =>
          opt.setName('type')
            .setDescription('Type of fire')
            .setRequired(true)
            .addChoices(
              { name: 'Estructural', value: 'structural' },
              { name: 'Residencial', value: 'residential' },
              { name: 'Forestal', value: 'forest' },
              { name: 'Industrial', value: 'industrial' }
            )
        )
        .addAttachmentOption(opt =>
          opt.setName('image1')
            .setDescription('First image of the fire')
            .setRequired(true)
        )
        .addAttachmentOption(opt =>
          opt.setName('image2')
            .setDescription('Second image of the fire')
            .setRequired(true)
        )
    ),
  async execute(interaction) {
    // Logic handled in fireReport on handler
    require('../../handlers/Fire/Report')(interaction);
  },
};