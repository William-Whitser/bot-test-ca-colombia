require('dotenv').config();

module.exports = {
  // Discord IDs
  LOG_CHANNEL_ID: process.env.LOG_CHANNEL_ID,   
  STAFF_ROLE_ID: process.env.STAFF_ROLE_ID,   

  // Emojis personalizados
  EMOJIS: {
    fire: '🔥',
    truck: '🚒',
    check: '✅',
    cross: '❌',
    warning: '⚠️',
  },

  // Fire types 
  FIRE_TYPES: {
    structural: 'Estructural',
    residential: 'Residencial',
    forest: 'Forestal',
    industrial: 'Industrial',
  },

  // Prisma config
  DATABASE_URL: process.env.DATABASE_URL,

  // Bot metadata
  BOT_NAME: 'Utilidades de Bomberos',
};