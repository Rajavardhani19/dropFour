const r = require("raylib");

const drawGrid = (grid) => {
  const { rows, cols, width, height } = grid;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = col * width;
      const y = row * height;

      r.DrawRectangle(x, y, width, height, r.BROWN);
    }
  }
};

const getPlayerBallColor = (player) => {
  const color = { [-1]: r.WHITE, 0: r.RED, 1: r.YELLOW };
  return color[player];
};

const drawBallsInsideGrid = (board, { width, height }, radius) => {
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[row].length; col++) {
      const color = getPlayerBallColor(board[row][col]);

      const x = col * width + width / 2;
      const y = row * height + height / 2;

      r.DrawCircle(x, y, radius, color);
    }
  }
};

const generatePlayersBall = (radius, currentPlayer) => {
  r.DrawCircle(
    r.GetScreenWidth() - 50,
    radius,
    radius,
    getPlayerBallColor(currentPlayer),
  );
};

const drawWinnerMessage = (gameState) => {
  r.DrawText(`PLAYER ${gameState.winner + 1} Won`, 300, 300, 50, r.GOLD);
};

const drawGameOver = (gameState) => {
  r.DrawText("GAME OVER", 250, 350, 70, r.MAROON);

  if (gameState.winner != -1) drawWinnerMessage(gameState);
};

const errorMsg = (gameState) => {
  r.DrawText("select correct cells", 200, 350, 36, r.GREEN);

  gameState.error = false;
};

const drawDashboard = (board, grid, ball, gameState) => {
  drawGrid(grid);
  drawBallsInsideGrid(board, grid, ball.radius);
  generatePlayersBall(ball.radius, gameState.currentPlayer);
};

module.exports = {
  drawDashboard,
  drawGameOver,
  errorMsg,
  releaseWinner: drawWinnerMessage,
};
