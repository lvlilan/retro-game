import themes from './themes';
import PositionedCharacter from './PositionedCharacter';
import { generateTeam } from './generators';
import { formatInfo } from './utils';
import GameState from './GameState';
import GamePlay from './GamePlay';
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
    this.positionedCharacters = [];
    this.state = new GameState();
    this.selectedCharacter = null;
  }

  init() {
    this.gamePlay.drawUi(themes.prairie);
    this.createTeams();
    this.drawTeams();

    this.gamePlay.addCellEnterListener(this.onCellEnter.bind(this));
    this.gamePlay.addCellLeaveListener(this.onCellLeave.bind(this));
    this.gamePlay.addCellClickListener(this.onCellClick.bind(this));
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

    this.positionedCharacters = positions;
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

  isPlayerCharacter(character) {
    return character instanceof Bowman
      || character instanceof Swordsman
      || character instanceof Magician;
  }

  onCellEnter(index) {
    const positioned = this.positionedCharacters.find((p) => p.position === index);
    if (positioned) {
      this.gamePlay.showCellTooltip(formatInfo(positioned.character), index);
    }
  }

  onCellLeave(index) {
    this.gamePlay.hideCellTooltip(index);
  }

  onCellClick(index) {
    if (this.state.currentPlayer !== 'player') {
      return;
    }

    const positioned = this.positionedCharacters.find((p) => p.position === index);

    if (!positioned) {
      GamePlay.showError('Выберите персонажа');
      return;
    }

    if (!this.isPlayerCharacter(positioned.character)) {
      GamePlay.showError('Это персонаж соперника');
      return;
    }

    if (this.selectedCharacter) {
      this.gamePlay.deselectCell(this.selectedCharacter.position);
    }

    this.selectedCharacter = positioned;
    this.gamePlay.selectCell(index, 'yellow');
  }
}
