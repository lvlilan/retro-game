export default class GameState {
  constructor() {
    this.currentPlayer = 'player';
  }

  // eslint-disable-next-line no-unused-vars
  static from(object) {
    const state = new GameState();
    if (object && object.currentPlayer) {
      state.currentPlayer = object.currentPlayer;
    }
    return state;
  }
}
