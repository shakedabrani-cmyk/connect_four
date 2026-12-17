import {
    DEFAULT_COLS,
    DEFAULT_ROWS,
    EMPTY_CELL,
    INVALID_COL,
    INVALID_ROW,
    PLAYERS,
    WIN_DIRECTIONS,
    WIN_LENGTH,
} from '../constants/gameConfig';

function copyBoard(board) {
    const nextBoard = [];
    for (let row = 0; row < board.length; row++) {
        nextBoard.push([...board[row]]);
    }
    return nextBoard;
}

function isWithinBounds(board, row, col) {
    return row >= 0 && row < board.length && col >= 0 && col < board[0].length;
}

function collectDirectionCells(board, startRow, startCol, dRow, dCol, player) {
    const cells = [];
    let row = startRow + dRow;
    let col = startCol + dCol;

    while (isWithinBounds(board, row, col) && board[row][col] === player) {
        cells.push({ row, col });
        row += dRow;
        col += dCol;
    }

    return cells;
}

export function createEmptyBoard(rows = DEFAULT_ROWS, cols = DEFAULT_COLS) {
    const board = [];

    for (let row = 0; row < rows; row++) {
        const currentRow = [];
        for (let col = 0; col < cols; col++) {
            currentRow.push(EMPTY_CELL);
        }
        board.push(currentRow);
    }

    return board;
}

export function getAvailableRow(board, col) {
    if (board.length === 0 || col < 0 || col >= board[0].length) {
        return INVALID_ROW;
    }

    for (let row = board.length - 1; row >= 0; row--) {
        if (board[row][col] === EMPTY_CELL) {
            return row;
        }
    }

    return INVALID_ROW;
}

export function getRandomAvailableColumn(board) {
    if (board.length === 0) {
        return INVALID_COL;
    }

    const availableCols = [];
    for (let col = 0; col < board[0].length; col++) {
        if (board[0][col] === EMPTY_CELL) {
            availableCols.push(col);
        }
    }

    if (availableCols.length === 0) {
        return INVALID_COL;
    }

    const randomIndex = Math.floor(Math.random() * availableCols.length);
    return availableCols[randomIndex];
}

export function dropToken(board, col, player) {
    const targetRow = getAvailableRow(board, col);
    if (targetRow === INVALID_ROW) {
        return null;
    }

    const nextBoard = copyBoard(board);
    nextBoard[targetRow][col] = player;

    return {
        board: nextBoard,
        row: targetRow,
        col,
    };
}

export function removeToken(board, row, col) {
    if (!isWithinBounds(board, row, col)) {
        return board;
    }

    const nextBoard = copyBoard(board);
    nextBoard[row][col] = EMPTY_CELL;
    return nextBoard;
}

export function findWinningCells(
    board,
    lastRow,
    lastCol,
    player,
    winLength = WIN_LENGTH
) {
    if (!isWithinBounds(board, lastRow, lastCol) || board[lastRow][lastCol] !== player) {
        return null;
    }

    for (let i = 0; i < WIN_DIRECTIONS.length; i++) {
        const dir = WIN_DIRECTIONS[i];
        const forward = collectDirectionCells(board, lastRow, lastCol, dir.dRow, dir.dCol, player);
        const backward = collectDirectionCells(board, lastRow, lastCol, -dir.dRow, -dir.dCol, player);
        const line = [...backward, { row: lastRow, col: lastCol }, ...forward];

        if (line.length >= winLength) {
            return line;
        }
    }

    return null;
}

export function isBoardFull(board) {
    if (board.length === 0) {
        return true;
    }

    for (let col = 0; col < board[0].length; col++) {
        if (board[0][col] === EMPTY_CELL) {
            return false;
        }
    }

    return true;
}

export function getNextPlayer(currentPlayer) {
    if (currentPlayer === PLAYERS.ONE) {
        return PLAYERS.TWO;
    }
    return PLAYERS.ONE;
}