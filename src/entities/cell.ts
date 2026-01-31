import { CellFillTypeEnum } from "../enums/enums";

export class Cell {
  // Todo: we will be having getters and setters
  row: number;
  column: number;
  cellFillType: CellFillTypeEnum;

  constructor(row: number, column: number) {
    this.row = row;
    this.column = column;
    this.cellFillType = CellFillTypeEnum.EMPTY;
  }

  // Getters and setters for all the Cell fields
  getRow(): number {
    return this.row;
  }
  getColumn(): number {
    return this.column;
  }
  getCellFillType(): CellFillTypeEnum {
    return this.cellFillType;
  }

  setCellFillType(cellFillType: CellFillTypeEnum) {
    this.cellFillType = cellFillType;
  }
}
