import { Game } from "../entities/game";
import { GameState } from "./baseState";

export class InProgressState extends GameState {
  constructor(game: Game) {
    super(game);
  }
}
