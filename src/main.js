const game = require("./game.js");

function loop(world) {
  while (game.running()) {
    game.update(world);
    game.draw(world);
  }
}

function main() {
  const world = game.setup();
  loop(world);
  game.teardown();
}

main();
