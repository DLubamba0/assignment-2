const fs = require("fs");

// Convert text to array of numbers
function parseNumbers(text) {
  return text
    .split("\n")
    .map(Number)
    .filter(num => !isNaN(num));
}

// Sum of numbers
function sumNumbers(numbers) {
  return numbers.reduce((sum, num) => sum + num, 0);
}

// Highest and lowest numbers
function findMinMax(numbers) {
  return {
    min: Math.min(...numbers),
    max: Math.max(...numbers)
  };
}

// Average of numbers
function calculateAverage(numbers) {
  if (numbers.length === 0) return 0;
  return sumNumbers(numbers) / numbers.length;
}

// Test using file (Step 8)
if (require.main === module) {
  const fileData = fs.readFileSync("data/sample-numbers.txt", "utf-8");
  const numbers = parseNumbers(fileData);

  console.log("Sum:", sumNumbers(numbers));
  console.log("Min/Max:", findMinMax(numbers));
  console.log("Average:", calculateAverage(numbers));
}

module.exports = {
  parseNumbers,
  sumNumbers,
  findMinMax,
  calculateAverage
};
