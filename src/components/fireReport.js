const { EmbedBuilder } = require('discord.js');
const { FIRE_TYPES, EMOJIS } = require('../config/constants');

module.exports = function fireReportEmbed(report) {
  return new EmbedBuilder()
    .setTitle(`${EMOJIS.fire} Reporte de Incendio`)
    .setDescription(`Tipo: ${FIRE_TYPES[report.fireType] || report.fireType}\nVehículo asignado: ${report.vehicle}`)
    .addFields(
      { name: '👨‍🚒 Bombero', value: report.firefighterName, inline: true },
      { name: '🆔 ID del Reporte', value: report.id, inline: true },
      { name: '📅 Fecha', value: new Date(report.createdAt).toLocaleString('es-CO'), inline: false }
    )
    .setImage(report.imageUrls[0])
    .setThumbnail(report.imageUrls[1])
    .setColor(0xff0000)
    .setFooter({ text: 'Sistema de Reportes de Bomberos' });
}; 