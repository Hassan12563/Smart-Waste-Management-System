jest.mock("../src/config/db", () => ({
  complaint: {
    create: jest.fn(),
  },
}));

const prisma = require("../src/config/db");
const complaintService = require("../src/services/complaint.service");

describe("complaintService.create", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("creates a complaint with the supplied data", async () => {
    const complaintData = {
      citizenId: "citizen-1",
      description: "Overflowing waste bin",
      beforeImageUrl: "https://example.com/image.jpg",
      latitude: 33.6844,
      longitude: 73.0479,
      binId: "bin-1",
    };

    const expectedComplaint = {
      id: "complaint-1",
      ...complaintData,
    };

    prisma.complaint.create.mockResolvedValue(expectedComplaint);

    const result = await complaintService.create(complaintData);

    expect(prisma.complaint.create).toHaveBeenCalledWith({
      data: complaintData,
    });

    expect(result).toEqual(expectedComplaint);
  });

  test("uses null when no bin ID is provided", async () => {
    const complaintData = {
      citizenId: "citizen-1",
      description: "Waste collection issue",
      beforeImageUrl: "https://example.com/image.jpg",
      latitude: 33.6844,
      longitude: 73.0479,
    };

    prisma.complaint.create.mockResolvedValue({
      id: "complaint-2",
      ...complaintData,
      binId: null,
    });

    await complaintService.create(complaintData);

    expect(prisma.complaint.create).toHaveBeenCalledWith({
      data: {
        ...complaintData,
        binId: null,
      },
    });
  });
});
