const r = require("raylib");
const UI = require("./drawUI.js");
const g = require("./gameState.js");

const running = () => {
  return !r.WindowShouldClose();
};

const setup = () => {
  const screen = { WIDTH: 500, HEIGHT: 500, TITLE: "dropFour", FPS: 60 };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);
  r.SetTargetFPS(screen.FPS);

  return g.getGameInfo();
};

const update = ({ grid, board, gameState, gameConfig }) => {
  if (gameState.isGameOver) return;

  g.updateDashboard(board, grid, gameState, gameConfig);
};

const draw = ({ board, grid, ball, gameState, gameConfig }) => {
  r.BeginDrawing();
  r.ClearBackground(r.ORANGE);

  UI.drawDashboard(board, grid, ball, gameState);

  if (gameState.error) UI.errorMsg(gameState, gameConfig);
  if (gameState.isGameOver) UI.drawGameOver(gameState);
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
