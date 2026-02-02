const {
  sumNumbers,
  findMinMax,
  calculateAverage
} = require("../src/numberProcessor");

describe("Number Processor Functions", () => {
  const numbers = [10, 20, 30, 40];

  test("calculates the sum of numbers", () => {
    expect(sumNumbers(numbers)).toBe(100);
  });

  test("finds highest and lowest numbers", () => {
    expect(findMinMax(numbers)).toEqual({ min: 10, max: 40 });
  });

  test("calculates the average", () => {
    expect(calculateAverage(numbers)).toBe(25);
  });

  test("handles empty array", () => {
    expect(calculateAverage([])).toBe(0);
  });
});
