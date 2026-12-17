const prisma = require("../config/db");

// Facade: provides a simplified interface for complaint operations.
const complaintService = {
  async create(data) {
    return await prisma.complaint.create({
      data: {
        citizenId: data.citizenId,
        description: data.description,
        beforeImageUrl: data.beforeImageUrl,
        latitude: data.latitude,
        longitude: data.longitude,
        binId: data.binId || null,
      },
    });
  },
};

module.exports = complaintService;
