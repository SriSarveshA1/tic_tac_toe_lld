import { Board } from "../entities/board";
import { CellFillTypeEnum } from "../enums/enums";

export interface IWinStrategy {
  checkForWin(board: Board, cellFillType: CellFillTypeEnum): boolean;
}
