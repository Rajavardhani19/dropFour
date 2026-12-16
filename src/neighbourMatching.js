const isMatchingSequence = (neighbourCells, board, row, col, matchLength) => {
  return (
    neighbourCells.length >= matchLength &&
    neighbourCells.every((n) => board[row][col] === n)
  );
};

const hasHorizantalMatch = (row, col, board, matchLength) => {
  const start = Math.max(0, col - matchLength + 1);
  const end = Math.min(board[row].length, col + matchLength);
  const croppedBoard = board[row].slice(start, end);

  for (let index = 0; index <= croppedBoard.length - matchLength; index++) {
    const neighbourCells = croppedBoard.slice(index, index + matchLength);

    if (isMatchingSequence(neighbourCells, board, row, col, matchLength))
      return true;
  }

  return false;
};

const hasVerticalMatch = (startingRow, col, board, matchLength) => {
  if (board[startingRow + matchLength - 1] === undefined) return;

  const croppedBoard = [];

  for (let row = startingRow; row < startingRow + matchLength; row++) {
    croppedBoard.push(board[row][col]);
  }

  return croppedBoard.every((value) => board[startingRow][col] === value);
};

const hasMatchingNeighbours = (row, column, board, gameConfig) => {
  return (
    hasHorizantalMatch(row, column, board, gameConfig.requiredMatches) ||
    hasVerticalMatch(row, column, board, gameConfig.requiredMatches)
  );
};

module.exports = { hasMatchingNeighbours };
