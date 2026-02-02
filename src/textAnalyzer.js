const fs = require("fs");

// Count total number of words
function countWords(text) {
  if (!text.trim()) return 0;
  return text.trim().split(/\s+/).length;
}

// Find the longest word
function findLongestWord(text) {
  const words = text.match(/\b\w+\b/g);
  if (!words) return "";
  return words.reduce((longest, word) =>
    word.length > longest.length ? word : longest
  );
}

// Count number of lines
function countLines(text) {
  if (!text) return 0;
  return text.split("\n").length;
}

// Test using files (Step 6)
if (require.main === module) {
  const sampleText = fs.readFileSync("data/sample-text.txt", "utf-8");

  console.log("Word Count:", countWords(sampleText));
  console.log("Longest Word:", findLongestWord(sampleText));
  console.log("Line Count:", countLines(sampleText));
}

module.exports = {
  countWords,
  findLongestWord,
  countLines
};
