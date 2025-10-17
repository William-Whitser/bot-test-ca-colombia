const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = async function createReport(data) {
  return await prisma.fireReport.create({
    data: {
      firefighterId: data.firefighterId,
      firefighterName: data.firefighterName,
      fireType: data.fireType,
      vehicle: data.vehicle,
      imageUrls: data.imageUrls,
    },
  });
};