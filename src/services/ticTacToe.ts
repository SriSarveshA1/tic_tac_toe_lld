import { Game } from "../entities/game";
import { Player } from "../entities/player";
import { CellFillTypeEnum, GameStatusEnum } from "../enums/enums";
import { IWinStrategy } from "../strategies/base";
import { RowWinStrategy } from "../strategies/rowWinStrategy";

export class TicTacToeService {
  // 1. We will build a new game, return the game instance
  // 2. Will have the makeMove(game,player,row,col) // will print the status of the game
  // 3. PrintBoard(game)
  strategies: Array<IWinStrategy>;
  constructor(strategies: Array<IWinStrategy>) {
    this.strategies = strategies;
  }

  createNewGame(
    player1: Player,
    player2: Player,
    noOfRows: number,
    noOfColumns: number,
  ): Game {
    return new Game(player1, player2, noOfRows, noOfColumns, this.strategies);
  }

  getCurrentTurn(game: Game) {
    return game.getCurrentTurn();
  }

  makeMove(game: Game, player: Player, row: number, col: number) {
    game.makeMove(player, row, col);
    console.log("After move, board looks like");
    this.printBoard(game);

    const gameStatus = game.getStatus();

    console.log("Game status is = ", gameStatus);

    if (
      gameStatus == GameStatusEnum.X_WON ||
      gameStatus == GameStatusEnum.O_WON ||
      gameStatus == GameStatusEnum.DRAW
    ) {
      console.log(`Game is concluded , and the end result is ${gameStatus}`);
    }
  }

  printBoard(game: Game) {
    for (let row = 0; row < game.board.getNoOfRows(); row++) {
      let chars = "";
      for (let column = 0; column < game.board.getNoOfColumns(); column++) {
        const value = game.board.getCell(row, column);
        if (value.getCellFillType() == CellFillTypeEnum.X) {
          chars += "X";
        } else if (value.getCellFillType() == CellFillTypeEnum.O) {
          chars += "O";
        } else {
          chars += "-";
        }

        chars += " ";
      }
      console.log(chars);
    }
  }
}
