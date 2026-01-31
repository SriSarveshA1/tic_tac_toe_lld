import { Game } from "../entities/game";
import { Player } from "../entities/player";
import { CellFillTypeEnum } from "../enums/enums";

export abstract class GameState {
  game: Game;

  constructor(game: Game) {
    this.game = game;
  }

  getCurrentTurn(): CellFillTypeEnum {
    if (
      this.game.getLastTurnFillType() &&
      this.game.getLastTurnFillType() == CellFillTypeEnum.X
    ) {
      return CellFillTypeEnum.O;
    }
    // In the case where the lastTurnFillType is Null or the lastTurn was O we return x
    return CellFillTypeEnum.X;
  }

  makeMove(player: Player, row: number, column: number): void {
    // Will have the implementation here
    this.game.board.setCell(row, column, player.cellFillType);
  }
}
