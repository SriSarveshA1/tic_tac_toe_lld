import { Game } from "../entities/game";
import { Player } from "../entities/player";
import { CellFillTypeEnum } from "../enums/enums";
import { GameState } from "./baseState";

export class CompleteState extends GameState {
  constructor(game: Game) {
    super(game);
  }

  getCurrentTurn(): CellFillTypeEnum {
    // By default we are returning 'X' the first turn symbol
    throw new Error(
      "Since the game state is completed, we can't get the next turn",
    );
  }

  makeMove(player: Player, row: number, column: number): void {
    throw new Error(
      "Since the game state is completed, we can't make next move",
    );
  }
}
