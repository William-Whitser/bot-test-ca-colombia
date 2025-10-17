const { Client, GatewayIntentBits, Collection } = require('discord.js');
const loadCommands = require('./utils/discord/loadCommands');
const loadEvents = require('./utils/discord/loadEvents');
require('dotenv').config();

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.commands = new Collection();
client.components = new Collection(); 
(async () => {
  await loadCommands(client);
  await loadEvents(client);
  await client.login(process.env.DISCORD_TOKEN);
})();