const { calculateHaversineDistance } = require("../src/utils/distance");

describe("calculateHaversineDistance", () => {
  test("returns zero for the same coordinates", () => {
    expect(calculateHaversineDistance(33.6844, 73.0479, 33.6844, 73.0479)).toBe(0);
  });

  test("calculates the distance between two different locations", () => {
    const distance = calculateHaversineDistance(0, 0, 0, 1);

    expect(distance).toBeCloseTo(111.19, 1);
  });

  test("returns the same distance when coordinates are reversed", () => {
    const first = calculateHaversineDistance(33.6844, 73.0479, 31.5204, 74.3587);
    const second = calculateHaversineDistance(31.5204, 74.3587, 33.6844, 73.0479);

    expect(first).toBeCloseTo(second, 5);
  });
});
