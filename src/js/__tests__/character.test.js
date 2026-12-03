import Character from '../Character';
import Bowman from '../characters/Bowman';
import Swordsman from '../characters/Swordsman';
import Magician from '../characters/Magician';
import Vampire from '../characters/Vampire';
import Undead from '../characters/Undead';
import Daemon from '../characters/Daemon';

describe('Character', () => {
  test('нельзя создать new Character()', () => {
    expect(() => new Character(1)).toThrow('Нельзя создавать объекты класса Character напрямую');
  });

  test('можно создать наследников', () => {
    expect(() => new Bowman(1)).not.toThrow();
    expect(() => new Swordsman(1)).not.toThrow();
    expect(() => new Magician(1)).not.toThrow();
    expect(() => new Vampire(1)).not.toThrow();
    expect(() => new Undead(1)).not.toThrow();
    expect(() => new Daemon(1)).not.toThrow();
  });
});

describe('Character stats', () => {
  test('Bowman: attack 25, defence 25', () => {
    const c = new Bowman(1);
    expect(c.attack).toBe(25);
    expect(c.defence).toBe(25);
    expect(c.type).toBe('bowman');
    expect(c.level).toBe(1);
    expect(c.health).toBe(50);
  });

  test('Swordsman: attack 40, defence 10', () => {
    const c = new Swordsman(1);
    expect(c.attack).toBe(40);
    expect(c.defence).toBe(10);
    expect(c.type).toBe('swordsman');
  });

  test('Magician: attack 10, defence 40', () => {
    const c = new Magician(1);
    expect(c.attack).toBe(10);
    expect(c.defence).toBe(40);
    expect(c.type).toBe('magician');
  });

  test('Vampire: attack 25, defence 25', () => {
    const c = new Vampire(1);
    expect(c.attack).toBe(25);
    expect(c.defence).toBe(25);
    expect(c.type).toBe('vampire');
  });

  test('Undead: attack 40, defence 10', () => {
    const c = new Undead(1);
    expect(c.attack).toBe(40);
    expect(c.defence).toBe(10);
    expect(c.type).toBe('undead');
  });

  test('Daemon: attack 10, defence 10', () => {
    const c = new Daemon(1);
    expect(c.attack).toBe(10);
    expect(c.defence).toBe(10);
    expect(c.type).toBe('daemon');
  });
});

describe('Character levelUp', () => {
  test('повышает уровень и здоровье', () => {
    const bowman = new Bowman(1);
    bowman.health = 10;
    bowman.levelUp();
    expect(bowman.level).toBe(2);
    expect(bowman.health).toBe(90);
  });

  test('health не больше 100', () => {
    const bowman = new Bowman(1);
    bowman.health = 50;
    bowman.levelUp();
    expect(bowman.health).toBe(100);
  });

  test('attack и defence увеличиваются', () => {
    const bowman = new Bowman(1);
    bowman.health = 50;
    const oldAttack = bowman.attack;
    const oldDefence = bowman.defence;
    bowman.levelUp();
    expect(bowman.attack).toBeGreaterThanOrEqual(oldAttack);
    expect(bowman.defence).toBeGreaterThanOrEqual(oldDefence);
  });
});
