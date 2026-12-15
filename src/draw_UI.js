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

const getColorOfBall = (value) => {
  return value === 0 ? r.WHITE : value === 1 ? r.RED : r.YELLOW;
};

const drawBallsInsideGrid = (gridArray, { width, height, gap }, radius) => {
  for (let row = 0; row < gridArray.length; row++) {
    for (let col = 0; col < gridArray[row].length; col++) {
      const color = getColorOfBall(gridArray[row][col]);
      const x = col * width + width / 2;
      const y = row * height + width / 2;

      r.DrawCircle(x, y, radius, color);
    }
  }
};

const generatePlayersBall = (radius, colourValue) => {
  r.DrawCircle(450, radius, radius, getColorOfBall(colourValue));
};

const drawGameOver = (game) => {
  r.DrawText(`${game.win}Win`, 200, 250, 36, r.GREEN);
};

const errorMsg = (gameState) => {
  r.DrawText("select correct cells", 200, 250, 36, r.GREEN);
  gameState.error = false;
};

const drawDashboard = (board, grid, ball, gameState) => {
  generatePlayersBall(ball.radius, gameState.currentPlayer);
  drawGrid(grid);
  drawBallsInsideGrid(board, grid, ball.radius);
};

module.exports = {
  drawDashboard,
  drawGameOver,
  errorMsg,
};
