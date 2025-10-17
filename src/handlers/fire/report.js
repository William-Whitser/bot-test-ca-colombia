const createReport = require('../../utils/db/createRportt');
const generateVehicle = require('../../utils/discord/generateVehicle');
const fireReportEmbed = require('../../components/fireReport');
const sendToLogChannel = require('../../utils/discord/sendToLogChannel');

module.exports = async function fireReport(interaction) {
  const type = interaction.options.getString('type');
  const image1 = interaction.options.getAttachment('image1');
  const image2 = interaction.options.getAttachment('image2');
  const vehicle = generateVehicle();

  const report = await createReport({
    firefighterId: interaction.user.id,
    firefighterName: interaction.user.username,
    fireType: type,
    imageUrls: [image1.url, image2.url],
    vehicle,
  });

  const embed = fireReportEmbed(report);
  await interaction.reply({ content: '🚨 Incendio registrado con éxito:', embeds: [embed] });
  await sendToLogChannel(interaction.client, embed);
};