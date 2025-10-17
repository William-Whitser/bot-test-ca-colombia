const { EmbedBuilder } = require('discord.js');
const deleteReport = require('../../utils/db/deleteReport');
const sendToLogChannel = require('../../utils/discord/sendToLogChannel');

module.exports = async function fireRemove(interaction) {
  const id = interaction.options.getString('id');
  const staffRoleId = process.env.STAFF_ROLE_ID;

  if (!interaction.member.roles.cache.has(staffRoleId)) {
    return interaction.reply({
      content: '❌ No tienes permiso para eliminar reportes.',
      flags: 1 << 6,
    });
  }

  const deleted = await deleteReport(id);

  if (!deleted) {
    return interaction.reply({
      content: `❌ No se encontró ningún reporte con el ID \`${id}\`.`,
      flags: 1 << 6,
    });
  }

  const embed = new EmbedBuilder()
    .setTitle('🗑️ Reporte eliminado')
    .setColor(0xff0000)
    .addFields(
      { name: 'ID', value: deleted.id, inline: true },
      { name: 'Bombero', value: `${deleted.firefighterName} (\`${deleted.firefighterId}\`)`, inline: true },
      { name: 'Tipo de incendio', value: deleted.fireType, inline: true },
      { name: 'Vehículo asignado', value: deleted.vehicle, inline: true }
    )
    .setTimestamp();

  await sendToLogChannel(interaction.client, embed);

  return interaction.reply({
    content: `✅ Reporte \`${id}\` eliminado correctamente.`,
    flags: 1 << 6,
  });
};