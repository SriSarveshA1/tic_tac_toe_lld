import { Board } from "../entities/board";
import { CellFillTypeEnum } from "../enums/enums";
import { IWinStrategy } from "./base";

export class RowWinStrategy implements IWinStrategy {
  checkForWin(board: Board, cellFillType: CellFillTypeEnum): boolean {
    // Basically iterate the rows,cols of the board and check if the "count of cellFillType" in any single row == board's noOfCols
    for (let row = 0; row < board.getNoOfRows(); row++) {
      let count = 0;
      for (let col = 0; col < board.getNoOfColumns(); col++) {
        if (board.getCell(row, col).getCellFillType() == cellFillType) {
          count++;
        }
      }
      if (count == board.getNoOfColumns()) {
        return true;
      }
    }
    return false;
  }
}
