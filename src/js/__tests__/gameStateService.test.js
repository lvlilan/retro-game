import GameStateService from '../GameStateService';

describe('GameStateService', () => {
  let storage;
  let service;

  beforeEach(() => {
    storage = {
      data: {},
      setItem(key, value) {
        this.data[key] = value;
      },
      getItem(key) {
        return this.data[key] || null;
      },
    };
    service = new GameStateService(storage);
  });

  test('save сохраняет состояние в storage', () => {
    service.save({ currentPlayer: 'player' });
    expect(storage.getItem('state')).toBe('{"currentPlayer":"player"}');
  });

  test('load загружает состояние из storage', () => {
    storage.setItem('state', '{"currentPlayer":"computer"}');
    expect(service.load()).toEqual({ currentPlayer: 'computer' });
  });

  test('load выбрасывает ошибку при невалидном JSON', () => {
    storage.setItem('state', 'invalid json');
    expect(() => service.load()).toThrow('Invalid state');
  });

  test('load возвращает null, если данных нет', () => {
    expect(service.load()).toBeNull();
  });
});
