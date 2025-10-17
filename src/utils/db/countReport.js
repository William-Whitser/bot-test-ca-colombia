const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = {
  async byServer(guildId) {
    return await prisma.fireReport.count();
  },
  async byUser(userId) {
    return await prisma.fireReport.count({
      where: { firefighterId: userId },
    });
  },
};