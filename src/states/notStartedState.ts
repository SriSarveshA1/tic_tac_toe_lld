import { Game } from "../entities/game";
import { CellFillTypeEnum, GameStatusEnum } from "../enums/enums";
import { GameState } from "./baseState";

export class NotStartedState extends GameState {
  constructor(game: Game) {
    super(game);
  }
  getCurrentTurn(): CellFillTypeEnum {
    // By default we are returning 'X' the first turn symbol
    return CellFillTypeEnum.X;
  }
}
