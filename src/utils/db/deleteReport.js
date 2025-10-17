const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = async function deleteReport(id) {
  return await prisma.fireReport.delete({
    where: { id },
  }).catch(() => null); // Return null if not found
};