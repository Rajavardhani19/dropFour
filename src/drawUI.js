const r = require("raylib");

const drawGrid = (grid) => {
  const { rows, cols, width, height } = grid;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = col * width;
      const y = row * height;

      r.DrawRectangle(x, y, width, height, r.BLACK);
    }
  }
};

const getPlayerBallColor = (player) => {
  const color = { 0: r.WHITE, 1: r.RED, 2: r.YELLOW };
  return color[player];
};

const drawBallsInsideGrid = (board, { width, height }, radius) => {
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[row].length; col++) {
      const color = getPlayerBallColor(board[row][col]);

      const x = col * width + width / 2;
      const y = row * height + width / 2;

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

const displayWinner = (gameState) => {
  r.DrawText(`PLAYER ${gameState.winner} Won`, 200, 325, 30, r.BLACK);
};

const drawGameOver = (gameState) => {
  r.DrawText("GAME OVER", 100, 350, 55, r.BLACK);

  if (gameState.winner != "White") displayWinner(gameState);
};

const errorMsg = (gameState, gameConfig) => {
  r.DrawText("select correct cells", 200, 350, 36, r.GREEN);
  if (--gameConfig.errorFrames === 0) {
    gameState.error = false;
    gameConfig.errorFrames = 20;
  }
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
  releaseWinner: displayWinner,
};
