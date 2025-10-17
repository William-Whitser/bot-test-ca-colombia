const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = async function getReport(id) {
  return await prisma.fireReport.findUnique({
    where: { id },
  });
};