import themes from './themes';
import PositionedCharacter from './PositionedCharacter';
import { generateTeam } from './generators';
import Bowman from './characters/Bowman';
import Swordsman from './characters/Swordsman';
import Magician from './characters/Magician';
import Vampire from './characters/Vampire';
import Undead from './characters/Undead';
import Daemon from './characters/Daemon';

const playerTypes = [Bowman, Swordsman, Magician];
const enemyTypes = [Vampire, Undead, Daemon];

export default class GameController {
  constructor(gamePlay, stateService) {
    this.gamePlay = gamePlay;
    this.stateService = stateService;
    this.playerTeam = null;
    this.enemyTeam = null;
  }

  init() {
    this.gamePlay.drawUi(themes.prairie);
    this.createTeams();
    this.drawTeams();
  }

  createTeams() {
    this.playerTeam = generateTeam(playerTypes, 1, 4);
    this.enemyTeam = generateTeam(enemyTypes, 1, 4);
  }

  drawTeams() {
    const positions = [];

    const playerPositions = this.getRandomPositions(4, [0, 1]);
    this.playerTeam.characters.forEach((character, i) => {
      positions.push(new PositionedCharacter(character, playerPositions[i]));
    });

    const enemyPositions = this.getRandomPositions(4, [6, 7]);
    this.enemyTeam.characters.forEach((character, i) => {
      positions.push(new PositionedCharacter(character, enemyPositions[i]));
    });

    this.gamePlay.redrawPositions(positions);
  }

  getRandomPositions(count, columns) {
    const boardSize = 8;
    const positions = [];
    const used = new Set();

    while (positions.length < count) {
      const row = Math.floor(Math.random() * boardSize);
      const col = columns[Math.floor(Math.random() * columns.length)];
      const index = row * boardSize + col;

      if (!used.has(index)) {
        used.add(index);
        positions.push(index);
      }
    }

    return positions;
  }

  // eslint-disable-next-line no-unused-vars
  onCellClick(index) {
    // TODO: block 4
  }

  // eslint-disable-next-line no-unused-vars
  onCellEnter(index) {
    // TODO: block 3
  }

  // eslint-disable-next-line no-unused-vars
  onCellLeave(index) {
    // TODO: block 3
  }
}
