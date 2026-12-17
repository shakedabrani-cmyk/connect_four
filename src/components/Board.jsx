import { useState } from 'react';
import { EMPTY_CELL } from '../constants/gameConfig';
import Cell from './Cell';

const MAX_BOARD_HEIGHT_PX = 400;
const MAX_CELL_SIZE_PX = 62;
const MAX_BOARD_WIDTH_PX = 620;
const BOARD_PADDING_PX = 24;

function Board({
                   board,
                   playersMeta,
                   currentPlayer,
                   winningCells,
                   lastMove,
                   isLocked,
                   onColumnClick,
               }) {
    const [hoveredCol, setHoveredCol] = useState(null);

    if (board.length === 0 || board[0].length === 0) {
        return null;
    }

    const rowsCount = board.length;
    const colsCount = board[0].length;

    const targetCellSize = Math.min(MAX_CELL_SIZE_PX, Math.floor(MAX_BOARD_HEIGHT_PX / rowsCount));
    const boardMaxWidth = Math.min(MAX_BOARD_WIDTH_PX, colsCount * targetCellSize + BOARD_PADDING_PX);

    const wrapperStyle = {
        maxWidth: `${boardMaxWidth}px`,
    };

    const gridStyle = {
        gridTemplateColumns: `repeat(${colsCount}, 1fr)`,
    };

    function isWinningCell(rowIndex, colIndex) {
        for (let i = 0; i < winningCells.length; i++) {
            if (winningCells[i].row === rowIndex && winningCells[i].col === colIndex) {
                return true;
            }
        }
        return false;
    }

    function isColumnFull(colIndex) {
        return board[0][colIndex] !== EMPTY_CELL;
    }

    function handleClick(colIndex) {
        if (isLocked || isColumnFull(colIndex)) {
            return;
        }
        onColumnClick(colIndex);
    }

    const activeColor = playersMeta[currentPlayer].color;

    return (
        <div
            className="board-wrapper"
            style={wrapperStyle}
            onMouseLeave={() => setHoveredCol(null)}
        >
            <div className="preview-row" style={gridStyle}>
                {board[0].map((_, colIndex) => {
                    const canDrop = !isLocked && !isColumnFull(colIndex);
                    const showPreview = canDrop && hoveredCol === colIndex;

                    let slotClass = 'preview-slot';
                    if (!canDrop) {
                        slotClass += ' preview-slot-disabled';
                    }

                    return (
                        <button
                            key={colIndex}
                            type="button"
                            className={slotClass}
                            onClick={() => handleClick(colIndex)}
                            onMouseEnter={() => setHoveredCol(colIndex)}
                        >
                            {showPreview && (
                                <span
                                    className="preview-token"
                                    style={{ backgroundColor: activeColor }}
                                />
                            )}
                        </button>
                    );
                })}
            </div>

            <div className="board" style={gridStyle}>
                {board.map((row, rowIndex) =>
                    row.map((cellValue, colIndex) => {
                        const colFull = isColumnFull(colIndex);
                        const isLastMove =
                            lastMove !== null &&
                            lastMove.row === rowIndex &&
                            lastMove.col === colIndex;

                        return (
                            <Cell
                                key={`${rowIndex}-${colIndex}`}
                                value={cellValue}
                                playersMeta={playersMeta}
                                rowIndex={rowIndex}
                                isWinning={isWinningCell(rowIndex, colIndex)}
                                isLastMove={isLastMove}
                                isHovered={hoveredCol === colIndex && !colFull}
                                isDisabled={isLocked || colFull}
                                onClick={() => handleClick(colIndex)}
                                onMouseEnter={() => setHoveredCol(colIndex)}
                            />
                        );
                    })
                )}
            </div>
        </div>
    );
}

export default Board;