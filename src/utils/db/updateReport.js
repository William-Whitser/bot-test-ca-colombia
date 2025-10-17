const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = async function updateReport(id, updates) {
  return await prisma.fireReport.update({
    where: { id },
    data: {
      fireType: updates.fireType,
      imageUrls: updates.imageUrls,
    },
  });
};