import {
  calcTileType, calcHealthLevel, formatInfo, canMove, canAttack,
} from '../utils';
import Bowman from '../characters/Bowman';
import Swordsman from '../characters/Swordsman';
import Magician from '../characters/Magician';

describe('calcTileType', () => {
  const size = 8;

  test('top-left', () => expect(calcTileType(0, size)).toBe('top-left'));
  test('top-right', () => expect(calcTileType(7, size)).toBe('top-right'));
  test('top', () => expect(calcTileType(3, size)).toBe('top'));
  test('left', () => expect(calcTileType(8, size)).toBe('left'));
  test('right', () => expect(calcTileType(15, size)).toBe('right'));
  test('center', () => expect(calcTileType(9, size)).toBe('center'));
  test('bottom-left', () => expect(calcTileType(56, size)).toBe('bottom-left'));
  test('bottom-right', () => expect(calcTileType(63, size)).toBe('bottom-right'));
  test('bottom', () => expect(calcTileType(60, size)).toBe('bottom'));
});

describe('calcHealthLevel', () => {
  test('critical при health < 15', () => {
    expect(calcHealthLevel(10)).toBe('critical');
    expect(calcHealthLevel(14)).toBe('critical');
  });

  test('normal при 15 <= health < 50', () => {
    expect(calcHealthLevel(15)).toBe('normal');
    expect(calcHealthLevel(30)).toBe('normal');
    expect(calcHealthLevel(49)).toBe('normal');
  });

  test('high при health >= 50', () => {
    expect(calcHealthLevel(50)).toBe('high');
    expect(calcHealthLevel(100)).toBe('high');
  });
});

describe('formatInfo', () => {
  test('возвращает строку с эмодзи', () => {
    const bowman = new Bowman(2);
    bowman.attack = 25;
    bowman.defence = 25;
    bowman.health = 50;

    const result = formatInfo(bowman);
    expect(result).toBe('🎖2 ⚔25 🛡25 ❤50');
  });
});

describe('canMove', () => {
  const size = 8;
  const from = 0;

  test('Swordsman может ходить на 4 клетки', () => {
    const s = new Swordsman(1);
    expect(canMove(s, from, 4, size)).toBe(true);
    expect(canMove(s, from, 32, size)).toBe(true);
    expect(canMove(s, from, 36, size)).toBe(true);
    expect(canMove(s, from, 5, size)).toBe(false);
  });

  test('Bowman может ходить на 2 клетки', () => {
    const b = new Bowman(1);
    expect(canMove(b, from, 2, size)).toBe(true);
    expect(canMove(b, from, 16, size)).toBe(true);
    expect(canMove(b, from, 18, size)).toBe(true);
    expect(canMove(b, from, 3, size)).toBe(false);
  });

  test('Magician может ходить на 1 клетку', () => {
    const m = new Magician(1);
    expect(canMove(m, from, 1, size)).toBe(true);
    expect(canMove(m, from, 8, size)).toBe(true);
    expect(canMove(m, from, 9, size)).toBe(true);
    expect(canMove(m, from, 2, size)).toBe(false);
  });

  test('нельзя ходить на ту же клетку', () => {
    const s = new Swordsman(1);
    expect(canMove(s, 0, 0, size)).toBe(false);
  });

  test('нельзя ходить не по прямой/диагонали', () => {
    const s = new Swordsman(1);
    expect(canMove(s, 0, 10, size)).toBe(false);
  });
});

describe('canAttack', () => {
  const size = 8;
  const from = 0;

  test('Swordsman атакует на 1 клетку', () => {
    const s = new Swordsman(1);
    expect(canAttack(s, from, 1, size)).toBe(true);
    expect(canAttack(s, from, 8, size)).toBe(true);
    expect(canAttack(s, from, 9, size)).toBe(true);
    expect(canAttack(s, from, 2, size)).toBe(false);
  });

  test('Bowman атакует на 2 клетки', () => {
    const b = new Bowman(1);
    expect(canAttack(b, from, 2, size)).toBe(true);
    expect(canAttack(b, from, 16, size)).toBe(true);
    expect(canAttack(b, from, 18, size)).toBe(true);
    expect(canAttack(b, from, 3, size)).toBe(false);
  });

  test('Magician атакует на 4 клетки', () => {
    const m = new Magician(1);
    expect(canAttack(m, from, 4, size)).toBe(true);
    expect(canAttack(m, from, 32, size)).toBe(true);
    expect(canAttack(m, from, 36, size)).toBe(true);
    expect(canAttack(m, from, 5, size)).toBe(false);
  });
});
