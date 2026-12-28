const r = require("raylib");

const fillCellWithcolor = (column, grid, color) => {
  for (let row = grid.length - 1; row > 0; row--) {
    if (grid[row][column] === 0) grid[row][column] = color === r.RED ? 1 : 2;
    break;
  }
};

const getColoumn = () => {
  let isItStop = false;
  while (!isItStop)
    if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
      console.log("hii");
      isItStop = true;
    }
};

const table = Array.from({ length: 6 }, () =>
  Array.from({ length: 7 }, () => 0),
);
// table[5][3] = 1;

const fillCellWithColor = (column, grid, color) => {
  for (let row = grid.length - 1; row > 0; row--) {
    if (grid[row][column] === 0) {
      grid[row][column] = color;
      break;
    }
  }
};

const haveSameColor = (original, neighbour) => {
  return original != neighbour || neighbour === undefined;
};

const checkHorzNeighbour = (mathcedCount, row, col, grid, direction) => {
  let precentCol = col;
  while (mathcedCount < 4) {
    precentCol += direction;
    if (haveSameColor(grid[row][col], grid[row][precentCol])) {
      return mathcedCount;
    }
    mathcedCount++;
  }
  return mathcedCount;
};

// const checkLeftHorz = (mathcedCount, row, col, grid) => {
//   let precentCol = col;
//   while (mathcedCount < 4) {
//     precentCol -= 1;
//     if (haveSameColor(grid[row][col], grid[row][precentCol])) {
//       break;
//     }
//     mathcedCount++;
//   }
//   return mathcedCount;
// };

const horzMatch = (row, col, grid, game) => {
  let mathcedCount = 0;
  if (!game.isGameOver) {
    mathcedCount = checkHorzNeighbour(mathcedCount, row, col, grid, 1);
    mathcedCount = checkHorzNeighbour(mathcedCount, row, col, grid, -1);
  }
  if (mathcedCount + 1 >= 4) {
    game.isGameOver = true;
  }
  console.log(grid);
};

table[5][9] = undefined;
table[5][6] = 1;
table[5][5] = 1;
table[5][4] = 1;

horzMatch(5, 4, table, { isGameOver: false });
