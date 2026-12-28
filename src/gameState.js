const match = require("./neighbourMatching.js");
const r = require("raylib");

const createBoard = (rows, cols, intial) => {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => intial),
  );
};

const getGameData = () => {
  const grid = { rows: 6, cols: 7, width: 100, height: 100 };

  return {
    board: createBoard(grid.rows, grid.cols, -1),
    grid,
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

const isMouseOutOfBounds = ({ x, y }, grid) => {
  const vertBoundary = y > grid.rows * grid.height;
  const horzBoundary = x > grid.cols * grid.width;

  return vertBoundary || horzBoundary;
};

const getBallLandingPosition = (board, grid, mousePoints) => {
  if (isMouseOutOfBounds(mousePoints, grid)) {
    return { row: undefined, column: undefined };
  }

  const column = Math.floor(mousePoints.x / grid.width);
  const row = getRow(column, board);

  return { row, column };
};

const fillCellWithPlayerBall = ({ row, column }, board, gameState) => {
  if (row === undefined || column === undefined)
    return (gameState.error = true);

  board[row][column] = gameState.currentPlayer;
  return board;
};

const switchPlayersTurn = (gameState) => {
  gameState.currentPlayer = (gameState.currentPlayer + 1) % 2;
};

const isGridFilled = (grid) => {
  return grid.every((row) => row.every((n) => n != -1));
};

const update = ({ board, grid, gameState, gameConfig }, mousePoints) => {
  const position = getBallLandingPosition(board, grid, mousePoints);

  board = fillCellWithPlayerBall(position, board, gameState);
  if (gameState.error) return;

  if (match.hasMatchingNeighbours(position, board, gameConfig)) {
    gameState.winner = board[position.row][position.column];
    gameState.isGameOver = true;
  }

  if (isGridFilled(board)) gameState.isGameOver = true;
  switchPlayersTurn(gameState);
};

const updateGrid = (world) => {
  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
    const mousePoints = { x: r.GetMouseX(), y: r.GetMouseY() };

    update(world, mousePoints);
  }
};

module.exports = { updateGrid, getGameData };
