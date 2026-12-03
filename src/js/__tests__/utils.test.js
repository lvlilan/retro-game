import { calcTileType, calcHealthLevel, formatInfo } from '../utils';
import Bowman from '../characters/Bowman';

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
