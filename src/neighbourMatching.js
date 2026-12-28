const isMatchingSequence = (neighbourCells, targetCell, matchLength) => {
  return (
    neighbourCells.length >= matchLength &&
    neighbourCells.every((n) => targetCell === n)
  );
};

const hasHorizantalMatch = ({ row, column }, board, matchLength) => {
  const start = Math.max(0, column - matchLength + 1);
  const end = Math.min(board[row].length, column + matchLength);
  const croppedBoard = board[row].slice(start, end);

  for (let index = 0; index <= croppedBoard.length - matchLength; index++) {
    const neighbourCells = croppedBoard.slice(index, index + matchLength);

    if (isMatchingSequence(neighbourCells, board[row][column], matchLength))
      return true;
  }

  return false;
};

const hasVerticalMatch = ({ row, column }, board, matchLength) => {
  if (board[row + matchLength - 1] === undefined) return;

  const croppedBoard = [];

  for (let r = row; r < row + matchLength; r++) {
    croppedBoard.push(board[r][column]);
  }

  return croppedBoard.every((value) => board[row][column] === value);
};

const hasMatchingNeighbours = (position, board, gameConfig) => {
  return (
    hasHorizantalMatch(position, board, gameConfig.requiredMatches) ||
    hasVerticalMatch(position, board, gameConfig.requiredMatches)
  );
};

module.exports = { hasMatchingNeighbours };
