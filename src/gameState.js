const match = require("./neighbourMatching.js");
const r = require("raylib");

const getGameInfo = () => {
  return {
    board: Array.from({ length: 6 }, () => Array.from({ length: 7 }, () => 0)),
    grid: { rows: 6, cols: 7, width: 50, height: 50 },
    ball: { radius: 15 },
    gameConfig: { requiredMatches: 4, errorFrames: 20 },
    gameState: {
      error: false,
      isGameOver: false,
      winner: "White",
      currentPlayer: 1,
    },
  };
};

const getRow = (column, grid) => {
  for (let row = grid.length - 1; row >= 0; row--)
    if (grid[row][column] === 0) return row;
};

const getBallLandingPosition = (board, grid) => {
  const { x, y } = { x: r.GetMouseX(), y: r.GetMouseY() };

  if (y < 0 || y > grid.rows * grid.height) {
    return { column: undefined, row: undefined };
  }

  const column = Math.floor(x / grid.width);
  const row = getRow(column, board);

  return { row, column };
};

const fillCellWithPlayerBall = (row, column, board, gameState) => {
  if (row === undefined || column === undefined)
    return (gameState.error = true);

  board[row][column] = gameState.currentPlayer;
};

const switchPlayersTurn = (gameState) => {
  gameState.currentPlayer = 3 - gameState.currentPlayer;
};

const isGridFilled = (grid) => {
  return grid.every((row) => row.every((n) => n != 0));
};

const update = (board, grid, gameState, gameConfig) => {
  const { row, column } = getBallLandingPosition(board, grid);

  fillCellWithPlayerBall(row, column, board, gameState);
  if (gameState.error) return;

  if (match.hasMatchingNeighbours(row, column, board, gameConfig)) {
    gameState.winner = board[row][column];
    gameState.isGameOver = true;
  }

  if (isGridFilled(board)) gameState.isGameOver = true;
  switchPlayersTurn(gameState);
};

const updateDashboard = (board, grid, gameState, gameConfig) => {
  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT))
    update(board, grid, gameState, gameConfig);
};

module.exports = { updateDashboard, getGameInfo };
