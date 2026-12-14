const r = require("raylib");
const d = require("./draw_UI.js");
const running = () => {
  return !r.WindowShouldClose();
};

const setup = () => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(500, 500, "dropFour");
  r.SetTargetFPS(60);
  const table = Array.from({ length: 6 }, () =>
    Array.from({ length: 7 }, () => 0),
  );
  const grid = { rows: 6, cols: 7, width: 50, height: 50, gap: 10 };
  return { table, grid };
};

const update = (world) => {};

const draw = ({ table, grid }) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);
  d.drawGrid(grid);
  d.drawBallsInsideGrid(table, grid, 15);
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
