const r = require("raylib");

function running() {
  return !r.WindowShouldClose();
}

function setup() {
  r.InitWindow(500, 500, "dropFour");
}

function update() {}

function draw() {}

function teardown() {
  r.CloseWindow();
}

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
