import { characterGenerator, generateTeam } from '../generators';
import Team from '../Team';
import Bowman from '../characters/Bowman';
import Swordsman from '../characters/Swordsman';
import Magician from '../characters/Magician';

describe('characterGenerator', () => {
  const allowedTypes = [Bowman, Swordsman, Magician];

  test('выдаёт бесконечно новых персонажей', () => {
    const generator = characterGenerator(allowedTypes, 3);
    for (let i = 0; i < 10; i++) {
      const character = generator.next().value;
      expect(allowedTypes.some((Type) => character instanceof Type)).toBe(true);
    }
  });

  test('уровень в диапазоне 1..maxLevel', () => {
    const generator = characterGenerator(allowedTypes, 3);
    for (let i = 0; i < 20; i++) {
      const character = generator.next().value;
      expect(character.level).toBeGreaterThanOrEqual(1);
      expect(character.level).toBeLessThanOrEqual(3);
    }
  });
});

describe('generateTeam', () => {
  const allowedTypes = [Bowman, Swordsman, Magician];

  test('возвращает Team с нужным количеством персонажей', () => {
    const team = generateTeam(allowedTypes, 3, 4);
    expect(team).toBeInstanceOf(Team);
    expect(team.characters.length).toBe(4);
  });

  test('уровни персонажей в диапазоне 1..maxLevel', () => {
    const team = generateTeam(allowedTypes, 2, 5);
    team.characters.forEach((character) => {
      expect(character.level).toBeGreaterThanOrEqual(1);
      expect(character.level).toBeLessThanOrEqual(2);
    });
  });
});

describe('Team', () => {
  test('создаётся пустой', () => {
    const team = new Team();
    expect(team.characters).toEqual([]);
    expect(team.size).toBe(0);
  });

  test('add добавляет персонажа', () => {
    const team = new Team();
    team.add(new Bowman(1));
    expect(team.size).toBe(1);
  });
});
