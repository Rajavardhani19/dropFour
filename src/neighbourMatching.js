const haveSameColor = (original, neighbour) => {
  return original != neighbour || neighbour === undefined;
};

const getHorzNeighbourMatchCount = (
  mathcedCount,
  row,
  col,
  grid,
  direction,
) => {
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

const horzMatch = (row, col, grid, game) => {
  let mathcedCount = 0;
  if (!game.isGameOver) {
    mathcedCount = getHorzNeighbourMatchCount(mathcedCount, row, col, grid, 1); //1 to check right
    mathcedCount = getHorzNeighbourMatchCount(mathcedCount, row, col, grid, -1); //-1 to check left
  }
  if (mathcedCount + 1 >= 4) {
    game.win = grid[row][col] === 1 ? "RED" : "YELLOW";
    return true;
  }
  return false;
};

const vertMatch = (row, col, grid, game) => {
  let mathcedCount = 1;
  let presentRow = row;
  if (!game.isGameOver) {
    while (mathcedCount < 4) {
      presentRow += 1;
      if (
        grid[presentRow] === undefined ||
        grid[row][col] != grid[presentRow][col]
      )
        return false;
      mathcedCount++;
    }
  }
  game.win = grid[row][col] === 1 ? "RED" : "YELLOW";
  return true;
};

const haveMatchedNeighbours = (row, column, table, game) => {
  return (
    horzMatch(row, column, table, game) || vertMatch(row, column, table, game)
  );
};

module.exports = { haveMatchedNeighbours };
