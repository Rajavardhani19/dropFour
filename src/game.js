const r = require("raylib");

const running = () => {
  return !r.WindowShouldClose();
};

const setup = () => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(500, 500, "dropFour");
  r.SetTargetFPS(60);
  const grid = { rows: 5, cols: 5, width: 50, height: 50, gap: 10 };
  return { grid };
};

const update = () => {};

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

const draw = ({ grid }) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);
  drawGrid(grid);
  r.EndDrawing();
};

const teardown = () => {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
