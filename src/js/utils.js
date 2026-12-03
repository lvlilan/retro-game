/**
 * @todo
 * @param index - индекс поля
 * @param boardSize - размер квадратного поля (в длину или ширину)
 * @returns строка - тип ячейки на поле:
 *
 * top-left
 * top-right
 * top
 * bottom-left
 * bottom-right
 * bottom
 * right
 * left
 * center
 *
 * @example
 * ```js
 * calcTileType(0, 8); // 'top-left'
 * calcTileType(1, 8); // 'top'
 * calcTileType(63, 8); // 'bottom-right'
 * calcTileType(7, 7); // 'left'
 * ```
 * */
export function calcTileType(index, boardSize) {
  const row = Math.floor(index / boardSize);
  const col = index % boardSize;

  if (row === 0 && col === 0) return 'top-left';
  if (row === 0 && col === boardSize - 1) return 'top-right';
  if (row === boardSize - 1 && col === 0) return 'bottom-left';
  if (row === boardSize - 1 && col === boardSize - 1) return 'bottom-right';
  if (row === 0) return 'top';
  if (row === boardSize - 1) return 'bottom';
  if (col === 0) return 'left';
  if (col === boardSize - 1) return 'right';
  return 'center';
}

export function calcHealthLevel(health) {
  if (health < 15) {
    return 'critical';
  }

  if (health < 50) {
    return 'normal';
  }

  return 'high';
}

export function formatInfo(character) {
  return `🎖${character.level} ⚔${character.attack} 🛡${character.defence} ❤${character.health}`;
}

export function getDistance(index1, index2, boardSize) {
  const row1 = Math.floor(index1 / boardSize);
  const col1 = index1 % boardSize;
  const row2 = Math.floor(index2 / boardSize);
  const col2 = index2 % boardSize;

  const rowDiff = Math.abs(row1 - row2);
  const colDiff = Math.abs(col1 - col2);

  if (rowDiff === 0 || colDiff === 0 || rowDiff === colDiff) {
    return Math.max(rowDiff, colDiff);
  }

  return Infinity;
}

export function canMove(character, from, to, boardSize) {
  const distance = getDistance(from, to, boardSize);
  const movementRange = {
    swordsman: 4,
    undead: 4,
    bowman: 2,
    vampire: 2,
    magician: 1,
    daemon: 1,
  };
  return distance > 0 && distance <= movementRange[character.type];
}

export function canAttack(character, from, to, boardSize) {
  const distance = getDistance(from, to, boardSize);
  const attackRange = {
    swordsman: 1,
    undead: 1,
    bowman: 2,
    vampire: 2,
    magician: 4,
    daemon: 4,
  };
  return distance > 0 && distance <= attackRange[character.type];
}
