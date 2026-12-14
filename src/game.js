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
  const grid = { rows: 6, cols: 6, width: 50, height: 50, gap: 10 };
  const ball = { radius: 15 };
  return { table, grid, colorValue: 1, ball, column: 0 };
};

const update = (world) => {
  const { grid, table } = world;
  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
    world.colorValue = world.colorValue === 1 ? 2 : 1;
    const column = Math.floor(r.GetMouseX() / (grid.width + grid.gap));
    d.fillCellWithColor(column, table, world.colorValue);
  }
};

const draw = ({ ball, colorValue, table, grid }) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  d.generatePlayersBall(ball.radius, colorValue);
  d.drawGrid(grid);
  d.drawBallsInsideGrid(table, grid, ball.radius);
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
