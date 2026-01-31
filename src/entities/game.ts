import { CellFillTypeEnum, GameStatusEnum } from "../enums/enums";
import { GameState } from "../states/baseState";
import { CompleteState } from "../states/completedState";
import { InProgressState } from "../states/inprogressState";
import { NotStartedState } from "../states/notStartedState";
import { IWinStrategy } from "../strategies/base";
import { Board } from "./board";
import { Player } from "./player";

export class Game {
  board: Board;
  state: GameState;
  status: GameStatusEnum;

  player1: Player;
  player2: Player;
  lastTurnFillType: CellFillTypeEnum | null;
  strategies: Array<IWinStrategy>;

  // Todo: we can have getters and setters for all the fields
  constructor(
    player1: Player,
    player2: Player,
    noOfRows: number,
    noOfColumns: number,
    strategies: Array<IWinStrategy>,
  ) {
    this.player1 = player1; // Todo: There should be set of validations that checks the player1 fillType is != player2's
    this.player2 = player2;
    this.state = new NotStartedState(this); // This will be the initial state of the game
    this.status = GameStatusEnum.NOT_STARTED; // This will be the initial status of the game
    this.board = new Board(noOfRows, noOfColumns);
    this.lastTurnFillType = null;
    this.strategies = strategies;
  }

  getPlayerWithFillType(cellFillType: CellFillTypeEnum): Player | null {
    if (this.player1.cellFillType == cellFillType) {
      return this.player1;
    } else if (this.player2.cellFillType == cellFillType) {
      return this.player2;
    }

    return null;
  }

  getLastTurnFillType(): CellFillTypeEnum | null {
    return this.lastTurnFillType;
  }

  setLastTurnFillType(cellFillType: CellFillTypeEnum) {
    this.lastTurnFillType = cellFillType;
  }

  setState(state: GameState) {
    // We can optimize this by just getting the enum of which state and setting the state class can be done by getting the correct
    // state class using factory
    this.state = state;
  }

  setStatus(status: GameStatusEnum) {
    switch (status) {
      case GameStatusEnum.NOT_STARTED:
        this.status = GameStatusEnum.NOT_STARTED;
        this.setState(new NotStartedState(this));
        break;

      case GameStatusEnum.IN_PROGRESS:
        this.status = GameStatusEnum.IN_PROGRESS;
        this.setState(new InProgressState(this));
        break;

      case GameStatusEnum.X_WON:
        this.status = GameStatusEnum.X_WON;
        this.setState(new CompleteState(this));
        break;

      case GameStatusEnum.O_WON:
        this.status = GameStatusEnum.O_WON;
        this.setState(new CompleteState(this));
        break;

      case GameStatusEnum.DRAW:
        this.status = GameStatusEnum.DRAW;
        this.setState(new CompleteState(this));
        break;
    }
  }

  getStatus(): GameStatusEnum {
    return this.status;
  }

  getCurrentTurn(): CellFillTypeEnum {
    return this.state.getCurrentTurn();
  }

  private checkForWin(cellFillType: CellFillTypeEnum): boolean {
    // We apply multiple strategies and check
    for (let i = 0; i < this.strategies.length; i++) {
      if (this.strategies[i].checkForWin(this.board, cellFillType)) {
        return true;
      }
    }
    return false;
  }

  private checkForDraw(): boolean {
    if (
      this.board.filledCells ==
      this.board.getNoOfColumns() * this.board.getNoOfRows()
    ) {
      return true;
    }
    return false;
  }

  private validateMove(player: Player, row: number, column: number): boolean {
    // 1. We check if the player is eligible
    // 2. If the row,column values are correct

    if (player.cellFillType != this.getCurrentTurn()) {
      throw new Error(
        `The given player's cellFillType ${player.cellFillType} is not matching with the actual fillType ${this.getCurrentTurn()}`,
      );
    }

    if (row < 0 && row > this.board.getNoOfRows() - 1) {
      throw new Error(
        `The given row ${row} is invalid for the no of row ${this.board.getNoOfRows()}`,
      );
    }

    if (column < 0 && column > this.board.getNoOfColumns() - 1) {
      throw new Error(
        `The given column ${column} is invalid for the no of columns ${this.board.getNoOfColumns()}`,
      );
    }

    if (
      this.board.cells[row][column].getCellFillType() != CellFillTypeEnum.EMPTY
    ) {
      throw new Error(`The given row ${row} and column ${column} is not empty`);
    }

    return true;
  }

  makeMove(player: Player, row: number, column: number) {
    if (!this.validateMove(player, row, column)) {
      // If the move is not valid we will throw
      throw new Error(
        "Invalid move, please provide the valid player,row and column value",
      );
    }
    this.state.makeMove(player, row, column);
    this.setLastTurnFillType(player.cellFillType);

    // Now we will check for win
    if (this.checkForWin(player.cellFillType)) {
      if (player.cellFillType == CellFillTypeEnum.X) {
        this.setStatus(GameStatusEnum.X_WON);
        return;
      }
      if (player.cellFillType == CellFillTypeEnum.O) {
        this.setStatus(GameStatusEnum.O_WON);
        return;
      }
    }

    if (this.checkForDraw()) {
      this.setStatus(GameStatusEnum.DRAW);
      return;
    }

    this.setStatus(GameStatusEnum.IN_PROGRESS);
  }
}
