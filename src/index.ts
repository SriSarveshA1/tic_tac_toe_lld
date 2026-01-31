import { Player } from "./entities/player";
import { User } from "./entities/user";
import { CellFillTypeEnum } from "./enums/enums";
import { TicTacToeService } from "./services/ticTacToe";
import { RowWinStrategy } from "./strategies/rowWinStrategy";

const rowWinStrategy = new RowWinStrategy();
const ticTackToeService = new TicTacToeService([rowWinStrategy]);

const user1 = new User("1", "sri");
const user2 = new User("2", "gopi");

const player1 = new Player(CellFillTypeEnum.X, user1.id);
const player2 = new Player(CellFillTypeEnum.O, user2.id);

const game1 = ticTackToeService.createNewGame(player1, player2, 3, 3);

console.log("current turn = ", ticTackToeService.getCurrentTurn(game1));
ticTackToeService.makeMove(game1, player1, 0, 1);

console.log("current turn = ", ticTackToeService.getCurrentTurn(game1));
ticTackToeService.makeMove(game1, player2, 1, 1);

console.log("current turn = ", ticTackToeService.getCurrentTurn(game1));
ticTackToeService.makeMove(game1, player1, 0, 0);

console.log("current turn = ", ticTackToeService.getCurrentTurn(game1));
ticTackToeService.makeMove(game1, player2, 1, 0);

console.log("current turn = ", ticTackToeService.getCurrentTurn(game1));
ticTackToeService.makeMove(game1, player1, 2, 2);

console.log("current turn = ", ticTackToeService.getCurrentTurn(game1));
ticTackToeService.makeMove(game1, player2, 2, 0);

console.log("current turn = ", ticTackToeService.getCurrentTurn(game1));
ticTackToeService.makeMove(game1, player1, 2, 1);

console.log("current turn = ", ticTackToeService.getCurrentTurn(game1));
ticTackToeService.makeMove(game1, player2, 0, 2);

console.log("current turn = ", ticTackToeService.getCurrentTurn(game1));
ticTackToeService.makeMove(game1, player1, 1, 2);
