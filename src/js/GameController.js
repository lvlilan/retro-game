import themes from './themes';

export default class GameController {
  constructor(gamePlay, stateService) {
    this.gamePlay = gamePlay;
    this.stateService = stateService;
  }

  init() {
    this.gamePlay.drawUi(themes.prairie);
  }

  // eslint-disable-next-line no-unused-vars
  onCellClick(index) {
    // TODO: react to click
  }

  // eslint-disable-next-line no-unused-vars
  onCellEnter(index) {
    // TODO: react to mouse enter
  }

  // eslint-disable-next-line no-unused-vars
  onCellLeave(index) {
    // TODO: react to mouse leave
  }
}
