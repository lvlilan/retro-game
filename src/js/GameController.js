import themes from './themes';
import PositionedCharacter from './PositionedCharacter';
import { generateTeam } from './generators';
import { formatInfo, canMove, canAttack } from './utils';
import cursors from './cursors';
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
const BOARD_SIZE = 8;
const THEMES = ['prairie', 'desert', 'arctic', 'mountain'];

export default class GameController {
  constructor(gamePlay, stateService) {
    this.gamePlay = gamePlay;
    this.stateService = stateService;
    this.playerTeam = null;
    this.enemyTeam = null;
    this.positionedCharacters = [];
    this.state = new GameState();
    this.selectedCharacter = null;
    this.currentLevel = 1;
  }

  init() {
    this.gamePlay.drawUi(themes.prairie);
    this.createTeams();
    this.drawTeams();

    this.gamePlay.addCellEnterListener(this.onCellEnter.bind(this));
    this.gamePlay.addCellLeaveListener(this.onCellLeave.bind(this));
    this.gamePlay.addCellClickListener(this.onCellClick.bind(this));
    this.gamePlay.addNewGameListener(this.onNewGame.bind(this));
    this.gamePlay.addSaveGameListener(this.onSaveGame.bind(this));
    this.gamePlay.addLoadGameListener(this.onLoadGame.bind(this));
  }

  createTeams() {
    this.playerTeam = generateTeam(playerTypes, this.currentLevel, 4);
    this.enemyTeam = generateTeam(enemyTypes, this.currentLevel, 4);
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
    const positions = [];
    const used = new Set();

    while (positions.length < count) {
      const row = Math.floor(Math.random() * BOARD_SIZE);
      const col = columns[Math.floor(Math.random() * columns.length)];
      const index = row * BOARD_SIZE + col;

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

    if (!this.selectedCharacter) {
      return;
    }

    const { character, position } = this.selectedCharacter;

    if (index === position) {
      return;
    }

    if (positioned) {
      if (this.isPlayerCharacter(positioned.character)) {
        this.gamePlay.setCursor(cursors.pointer);
        this.gamePlay.deselectCell(index);
      } else if (canAttack(character, position, index, BOARD_SIZE)) {
        this.gamePlay.setCursor(cursors.crosshair);
        this.gamePlay.selectCell(index, 'red');
      } else {
        this.gamePlay.setCursor(cursors.notallowed);
      }
    } else if (canMove(character, position, index, BOARD_SIZE)) {
      this.gamePlay.setCursor(cursors.pointer);
      this.gamePlay.selectCell(index, 'green');
    } else {
      this.gamePlay.setCursor(cursors.notallowed);
    }
  }

  onCellLeave(index) {
    this.gamePlay.hideCellTooltip(index);

    if (this.selectedCharacter && this.selectedCharacter.position !== index) {
      this.gamePlay.deselectCell(index);
    }

    this.gamePlay.setCursor(cursors.auto);
  }

  onCellClick(index) {
    if (this.state.gameOver) {
      return;
    }

    if (this.state.currentPlayer !== 'player') {
      return;
    }

    const positioned = this.positionedCharacters.find((p) => p.position === index);

    if (this.selectedCharacter) {
      if (positioned) {
        if (this.isPlayerCharacter(positioned.character)) {
          this.gamePlay.deselectCell(this.selectedCharacter.position);
          this.selectedCharacter = positioned;
          this.gamePlay.selectCell(index, 'yellow');
        } else if (canAttack(
          this.selectedCharacter.character,
          this.selectedCharacter.position,
          index,
          BOARD_SIZE,
        )) {
          this.attack(this.selectedCharacter, positioned);
        } else {
          GamePlay.showError('Нельзя атаковать этого персонажа');
        }
        return;
      }

      if (canMove(
        this.selectedCharacter.character,
        this.selectedCharacter.position,
        index,
        BOARD_SIZE,
      )) {
        this.moveCharacter(this.selectedCharacter, index);
        return;
      }

      GamePlay.showError('Нельзя переместиться на эту клетку');
      return;
    }

    if (!positioned) {
      GamePlay.showError('Выберите персонажа');
      return;
    }

    if (!this.isPlayerCharacter(positioned.character)) {
      GamePlay.showError('Это персонаж соперника');
      return;
    }

    this.selectedCharacter = positioned;
    this.gamePlay.selectCell(index, 'yellow');
  }

  onNewGame() {
    this.state = new GameState();
    this.currentLevel = 1;
    this.selectedCharacter = null;
    this.positionedCharacters = [];
    this.gamePlay.drawUi(themes.prairie);
    this.createTeams();
    this.drawTeams();
  }

  onSaveGame() {
    this.state.positionedCharacters = this.positionedCharacters;
    this.state.currentLevel = this.currentLevel;
    this.stateService.save(this.state);
    GamePlay.showMessage('Игра сохранена');
  }

  onLoadGame() {
    try {
      const loaded = this.stateService.load();
      this.state = GameState.from(loaded);
      this.positionedCharacters = this.state.positionedCharacters || [];
      this.currentLevel = this.state.currentLevel || 1;
      this.selectedCharacter = null;
      this.gamePlay.drawUi(THEMES[this.currentLevel - 1]);
      this.gamePlay.redrawPositions(this.positionedCharacters);
      GamePlay.showMessage('Игра загружена');
    } catch (e) {
      GamePlay.showError('Не удалось загрузить игру');
    }
  }

  moveCharacter(positioned, toIndex) {
    this.gamePlay.deselectCell(positioned.position);
    positioned.position = toIndex;
    this.gamePlay.redrawPositions(this.positionedCharacters);
    this.selectedCharacter = null;
    this.state.currentPlayer = 'computer';
    this.computerTurn();
  }

  attack(attacker, target) {
    const damage = Math.max(
      attacker.character.attack - target.character.defence,
      attacker.character.attack * 0.1,
    );
    target.character.health -= damage;

    this.gamePlay.showDamage(target.position, damage).then(() => {
      if (target.character.health <= 0) {
        this.positionedCharacters = this.positionedCharacters.filter(
          (p) => p !== target,
        );
      }
      this.gamePlay.redrawPositions(this.positionedCharacters);
      this.selectedCharacter = null;

      this.checkGameEnd();

      if (!this.state.gameOver && this.positionedCharacters.length > 0) {
        this.state.currentPlayer = 'computer';
        this.computerTurn();
      }
    });
  }

  computerTurn() {
    if (this.state.currentPlayer !== 'computer' || this.state.gameOver) {
      return;
    }

    setTimeout(() => {
      if (this.state.gameOver) {
        return;
      }

      const enemies = this.positionedCharacters.filter(
        (p) => !this.isPlayerCharacter(p.character),
      );
      const players = this.positionedCharacters.filter(
        (p) => this.isPlayerCharacter(p.character),
      );

      if (enemies.length === 0 || players.length === 0) {
        return;
      }

      for (const enemy of enemies) {
        for (const player of players) {
          if (canAttack(enemy.character, enemy.position, player.position, BOARD_SIZE)) {
            this.enemyAttack(enemy, player);
            return;
          }
        }
      }

      const enemy = enemies[Math.floor(Math.random() * enemies.length)];
      const target = players[Math.floor(Math.random() * players.length)];

      const targetRow = Math.floor(target.position / BOARD_SIZE);
      const targetCol = target.position % BOARD_SIZE;
      const enemyRow = Math.floor(enemy.position / BOARD_SIZE);
      const enemyCol = enemy.position % BOARD_SIZE;

      const rowDiff = Math.sign(targetRow - enemyRow);
      const colDiff = Math.sign(targetCol - enemyCol);

      const newRow = enemyRow + rowDiff;
      const newCol = enemyCol + colDiff;
      const newIndex = newRow * BOARD_SIZE + newCol;

      const occupied = this.positionedCharacters.some((p) => p.position === newIndex);
      const inBounds = newRow >= 0 && newRow < BOARD_SIZE
        && newCol >= 0 && newCol < BOARD_SIZE;

      if (!occupied && inBounds) {
        enemy.position = newIndex;
        this.gamePlay.redrawPositions(this.positionedCharacters);
      }

      this.state.currentPlayer = 'player';
    }, 500);
  }

  enemyAttack(attacker, target) {
    const damage = Math.max(
      attacker.character.attack - target.character.defence,
      attacker.character.attack * 0.1,
    );
    target.character.health -= damage;

    this.gamePlay.showDamage(target.position, damage).then(() => {
      if (target.character.health <= 0) {
        this.positionedCharacters = this.positionedCharacters.filter(
          (p) => p !== target,
        );
      }
      this.gamePlay.redrawPositions(this.positionedCharacters);

      this.checkGameEnd();

      if (!this.state.gameOver) {
        this.state.currentPlayer = 'player';
      }
    });
  }

  checkGameEnd() {
    const enemies = this.positionedCharacters.filter(
      (p) => !this.isPlayerCharacter(p.character),
    );
    const players = this.positionedCharacters.filter(
      (p) => this.isPlayerCharacter(p.character),
    );

    if (enemies.length === 0) {
      if (players.length === 0) {
        this.state.gameOver = true;
        GamePlay.showMessage('Ничья!');
        return;
      }

      players.forEach((p) => p.character.levelUp());
      this.currentLevel = (this.currentLevel || 1) + 1;

      if (this.currentLevel > 4) {
        this.state.gameOver = true;
        GamePlay.showMessage('Вы прошли все уровни!');
        return;
      }

      this.startNewLevel();
    } else if (players.length === 0) {
      this.state.gameOver = true;
      GamePlay.showError('Вы проиграли!');
    }
  }

  startNewLevel() {
    const theme = THEMES[this.currentLevel - 1];

    this.gamePlay.drawUi(theme);
    this.createTeams();
    this.drawTeams();

    this.selectedCharacter = null;
    this.state.currentPlayer = 'player';
  }
}
