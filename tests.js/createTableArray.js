const r = require("raylib");

const fillCellWithcolor = (column, grid, color) => {
  for (let row = grid.length - 1; row > 0; row--) {
    if (grid[row][column] === 0) grid[row][column] = color === r.RED ? 1 : 2;
    break;
  }
};

fillCellWithcolor(1, grid, r.RED);
console.log(grid);
