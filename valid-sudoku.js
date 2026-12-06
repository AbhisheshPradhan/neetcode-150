function isValidSudoku(board) {
  const map = new Map();

  for (let row = 0; row < board.length; row++) {
    let rowKey = `row${row}`;
    for (let col = 0; col < board[row].length; col++) {
      let item = board[row][col];
      let colKey = `col${col}`;
      let boxKey = getBoxKey(row, col);

      if (item !== ".") {
        if (!map.has(rowKey)) {
          map.set(rowKey, new Set());
        } else {
          if (map.get(rowKey).has(item)) {
            return false;
          }
        }
        if (!map.has(colKey)) {
          map.set(colKey, new Set());
        } else {
          if (map.get(colKey).has(item)) {
            return false;
          }
        }
        if (!map.has(boxKey)) {
          map.set(boxKey, new Set());
        } else {
          if (map.get(boxKey).has(item)) {
            return false;
          }
        }
        map.get(rowKey).add(item);
        map.get(boxKey).add(item);
        map.get(colKey).add(item);
      }
    }
  }

  return true;
}

function getBoxKey(row, col) {
  let key = "box";

  if (row < 3) {
    key += "1";
  } else if (row < 6 && row >= 3) {
    key += "2";
  } else {
    key += "3";
  }
  if (col < 3) {
    key += "1";
  } else if (col < 6 && col >= 3) {
    key += "2";
  } else {
    key += "3";
  }
  return key;
}

console.log(
  isValidSudoku([
    ["1", "2", ".", ".", "3", ".", ".", ".", "."],
    ["4", ".", ".", "5", ".", ".", ".", ".", "."],
    [".", "9", "1", ".", ".", ".", ".", ".", "3"],
    ["5", ".", ".", ".", "6", ".", ".", ".", "4"],
    [".", ".", ".", "8", ".", "3", ".", ".", "5"],
    ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
    [".", ".", ".", ".", ".", ".", "2", ".", "."],
    [".", ".", ".", "4", "1", "9", ".", ".", "8"],
    [".", ".", ".", ".", "8", ".", ".", "7", "9"],
  ]),
);
