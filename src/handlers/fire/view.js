const getReport = require('../../utils/db/getReport');
const fireReportEmbed = require('../../components/fireReport');

module.exports = async function fireView(interaction) {
  const id = interaction.options.getString('id');
  const report = await getReport(id);

    interaction.reply({
    content: '.',
    flags: 1 << 6, 
});

  const embed = fireReportEmbed(report);
  await interaction.reply({ embeds: [embed] });
};