const r = require("raylib");

const drawGrid = (grid) => {
  const { rows, cols, width, height, gap } = grid;
  for (let i = 1; i <= rows; i++) {
    for (let j = 1; j <= cols; j++) {
      r.DrawRectangle(
        i * (width + gap),
        j * (height + gap),
        width,
        height,
        r.BLACK,
      );
    }
  }
};

const getColorOfBall = (value) => {
  return value === 0 ? r.WHITE : value === 1 ? r.RED : r.YELLOW;
};

const drawBallsInsideGrid = (gridArray, { width, gap }, radius) => {
  for (let i = 0; i < gridArray.length; i++) {
    for (let j = 0; j < gridArray[i].length; j++) {
      const color = getColorOfBall(gridArray[i][j]);
      const ballCenterGap = width + gap;
      r.DrawCircle(
        (i + 1) * ballCenterGap + radius + gap,
        (j + 1) * ballCenterGap + radius + gap,
        radius,
        color,
      );
    }
  }
};

module.exports = {
  drawGrid,
  drawBallsInsideGrid,
};
