import { CellFillTypeEnum } from "../enums/enums";

export class Player {
  cellFillType: CellFillTypeEnum;
  userId: string;

  constructor(cellFillType: CellFillTypeEnum, userId: string) {
    this.cellFillType = cellFillType;
    this.userId = userId;
  }
}
