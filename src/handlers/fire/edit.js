const countReports = require('../../utils/db/countReport');

module.exports = async function fireCount(interaction) {
  const scope = interaction.options.getString('scope');
  let count;

  if (scope === 'server') {
    count = await countReports.byServer(interaction.guild.id);
    await interaction.reply(`🔥 El servidor tiene ${count} reportes de incendio.`);
  } else {
    count = await countReports.byUser(interaction.user.id);
    await interaction.reply(`👨‍🚒 Has registrado ${count} reportes de incendio.`);
  }
};