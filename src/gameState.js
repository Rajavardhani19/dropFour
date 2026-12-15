const match = require("./neighbourMatching.js");
const r = require("raylib");

const getRow = (column, grid) => {
  for (let row = grid.length - 1; row >= 0; row--)
    if (grid[row][column] === 0) return row;
};

const getLandingPosition = (board, grid) => {
  const y = r.GetMouseY();
  const dimensions = { column: undefined, row: undefined };

  if (y >= 0 && y < grid.rows * grid.height) {
    dimensions.column = Math.floor(r.GetMouseX() / grid.width);
    dimensions.row = getRow(dimensions.column, board);
  }
  return dimensions;
};

const fillCellWithPlayerBall = (row, column, board, gameState) => {
  if (row === undefined || column === undefined)
    return (gameState.error = true);

  board[row][column] = gameState.currentPlayer;
};

const changePlayersTurn = (gameState) => {
  gameState.currentPlayer = gameState.currentPlayer === 1 ? 2 : 1;
};

const update = (board, grid, gameState) => {
  const { column, row } = getLandingPosition(board, grid);
  if (gameState.error) return;

  fillCellWithPlayerBall(row, column, board, gameState);

  if (match.haveMatchedNeighbours(row, column, board, gameState)) {
    gameState.isGameOver = true;
  }
  changePlayersTurn(gameState);
};

const updateDashboard = (board, grid, gameState) => {
  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT))
    update(board, grid, gameState);
};

module.exports = { updateDashboard };
