const r = require("raylib");
const UI = require("./draw_UI.js");
const g = require("./gameState.js");

const running = () => {
  return !r.WindowShouldClose();
};

const setup = () => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(500, 500, "dropFour");
  r.SetTargetFPS(60);

  const board = Array.from({ length: 6 }, () =>
    Array.from({ length: 7 }, () => 0),
  );
  const grid = { rows: 6, cols: 7, width: 50, height: 50 };
  const ball = { radius: 15 };
  const gameState = {
    error: false,
    isGameOver: false,
    Win: "White",
    currentPlayer: 1,
  };
  return { board, grid, ball, gameState };
};

const update = (world) => {
  const { grid, board, gameState } = world;

  if (gameState.isGameOver) return;
  g.updateDashboard(board, grid, gameState);
};

const draw = ({ ball, board, grid, gameState }) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  UI.drawDashboard(board, grid, ball, gameState);

  if (gameState.error) UI.errorMsg(gameState);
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
