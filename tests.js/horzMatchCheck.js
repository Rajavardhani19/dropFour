const assert = require("node:assert");
const { describe, it } = require("node:test");
const { getAllDiagonalElements } = require("../src/neighbourMatching.js");

const horzMatch = (row, col, grid) => {
  const cropArray = grid[row].slice(0, col + 4);
  for (let i = 0; i < cropArray.length; i++) {
    const subArray = cropArray.slice(i, i + 4);
    if (subArray.every((n) => grid[row][col] === n)) {
      return;
    }
  }
};

const grid = [
  [1, 2, 3, 4, 5, 4],
  [6, 7, 2, 3, 4, 5],
  [2, 2, 2, 2, 2, 6],
  [6, 6, 2, 3, 4, 5],
  [1, 4, 5, 6, 6, 4],
  [6, 7, 2, 3, 4, 5],
  [8, 6, 5, 4, 3, 4],
  [6, 7, 2, 3, 4, 5],
];

horzMatch(1, 4, grid);

describe("getDiagonalElements", () => {
  it("for 4th row and 3rd column", () => {
    assert.deepStrictEqual(
      getAllDiagonalElements(4, 3, grid),
      [6, 2, 2, 6, 4, 4],
    );
  });
  it("for 5th row and 3rd column", () => {
    assert.deepStrictEqual(
      getAllDiagonalElements(5, 3, grid),
      [2, 6, 5, 3, 3, 5],
    );
  });
  it("for 4th row and 0 column", () => {
    assert.deepStrictEqual(getAllDiagonalElements(4, 0, grid), [1, 7, 5, 3]);
  });
});
