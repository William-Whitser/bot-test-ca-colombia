const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('fire3')
    .setDescription('Fire-related commands')
    .addSubcommand(sub =>
      sub.setName('edit')
        .setDescription('Edit an existing fire report')
        .addStringOption(opt =>
          opt.setName('id')
            .setDescription('Report ID to edit')
            .setRequired(true)
        )
        .addStringOption(opt =>
          opt.setName('type')
            .setDescription('New fire type')
            .addChoices(
              { name: 'Estructural', value: 'structural' },
              { name: 'Residencial', value: 'residential' },
              { name: 'Forestal', value: 'forest' },
              { name: 'Industrial', value: 'industrial' }
            )
        )
        .addAttachmentOption(opt =>
          opt.setName('image1')
            .setDescription('New first image')
        )
        .addAttachmentOption(opt =>
          opt.setName('image2')
            .setDescription('New second image')
        )
    ),
  async execute(interaction) {
    require('../../handlers/fire/fireEdit')(interaction);
  },
};