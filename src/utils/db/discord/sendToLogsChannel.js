const { LOG_CHANNEL_ID } = require('../../config/constants');

module.exports = async function sendToLogChannel(client, embed) {
  const channel = client.channels.cache.get(LOG_CHANNEL_ID);
  if (!channel) return console.warn('⚠️ Canal de logs no encontrado.');
  await channel.send({ embeds: [embed] });
};