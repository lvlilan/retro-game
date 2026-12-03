export default class GameState {
  constructor() {
    this.currentPlayer = 'player';
    this.currentLevel = 1;
    this.maxScore = 0;
    this.currentScore = 0;
    this.gameOver = false;
  }

  // eslint-disable-next-line no-unused-vars
  static from(object) {
    const state = new GameState();
    if (object) {
      if (object.currentPlayer) state.currentPlayer = object.currentPlayer;
      if (object.currentLevel) state.currentLevel = object.currentLevel;
      if (object.maxScore) state.maxScore = object.maxScore;
      if (object.currentScore) state.currentScore = object.currentScore;
      if (object.gameOver) state.gameOver = object.gameOver;
    }
    return state;
  }
}
