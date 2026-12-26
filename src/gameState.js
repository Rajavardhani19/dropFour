const match = require("./neighbourMatching.js");
const r = require("raylib");

const getGameData = () => {
  return {
    board: Array.from({ length: 6 }, () => Array.from({ length: 7 }, () => -1)),
    grid: { rows: 6, cols: 7, width: 100, height: 100 },
    ball: { radius: 15 },
    gameConfig: { requiredMatches: 4 },
    gameState: {
      error: false,
      isGameOver: false,
      winner: -1,
      currentPlayer: 0,
    },
  };
};

const getRow = (column, board) => {
  for (let row = board.length - 1; row >= 0; row--) {
    if (board[row][column] === -1) return row;
  }
};

const getBallLandingPosition = (board, grid, { x, y }) => {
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
  gameState.currentPlayer = (gameState.currentPlayer + 1) % 2;
};

const isGridFilled = (grid) => {
  return grid.every((row) => row.every((n) => n != -1));
};

const update = (board, grid, gameState, gameConfig, mousePoints) => {
  const { row, column } = getBallLandingPosition(board, grid, mousePoints);

  fillCellWithPlayerBall(row, column, board, gameState);
  if (gameState.error) return;

  if (match.hasMatchingNeighbours(row, column, board, gameConfig)) {
    gameState.winner = board[row][column];
    gameState.isGameOver = true;
  }

  if (isGridFilled(board)) gameState.isGameOver = true;
  switchPlayersTurn(gameState);
};

const updateGrid = (board, grid, gameState, gameConfig) => {
  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
    const mousePoints = { x: r.GetMouseX(), y: r.GetMouseY() };

    update(board, grid, gameState, gameConfig, mousePoints);
  }
};

module.exports = { updateGrid, getGameData };
