import { CellFillTypeEnum } from "../enums/enums";
import { Cell } from "./cell";

export class Board {
  // Todo: We can have builder class to set the properties of the class
  noOfRows: number;
  noOfColumns: number;
  cells: Array<Array<Cell>>;
  filledCells: number;

  // Todo: We can use builder pattern to optimize this better
  private initializeCells() {
    for (let row = 0; row < this.noOfRows; row++) {
      const rowCells: Array<Cell> = [];
      for (let column = 0; column < this.noOfColumns; column++) {
        rowCells.push(new Cell(row, column));
      }
      this.cells.push(rowCells);
    }
  }

  constructor(noOfRows: number, noOfColumns: number) {
    this.noOfRows = noOfRows;
    this.noOfColumns = noOfColumns;
    this.cells = [];
    this.filledCells = 0;
    this.initializeCells();
  }

  getNoOfRows(): number {
    return this.noOfRows;
  }

  getNoOfColumns(): number {
    return this.noOfColumns;
  }

  getCell(row: number, column: number): Cell {
    return this.cells[row][column];
  }

  setFilledCells(value: number) {
    this.filledCells = value;
  }

  getFilledCells() {
    return this.filledCells;
  }

  setCell(row: number, column: number, cellFillType: CellFillTypeEnum): void {
    const cell = this.getCell(row, column);
    cell.setCellFillType(cellFillType);

    if (cellFillType != CellFillTypeEnum.EMPTY) {
      this.setFilledCells(this.getFilledCells() + 1);
    }
  }
}
