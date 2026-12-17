import { useEffect, useState } from 'react';
import './App.css';
import {
    COMPUTER_THINK_DELAY_MS,
    DEFAULT_COLS,
    DEFAULT_PLAYER_META,
    DEFAULT_ROWS,
    DROP_BASE_DURATION_SEC,
    DROP_COMPLETE_BUFFER_MS,
    DROP_STEP_DURATION_SEC,
    GAME_MODES,
    GAME_STATUS,
    INVALID_COL,
    ONE_SECOND_MS,
    PLAYERS,
    TURN_TIME_LIMIT_SECONDS,
    UNDO_TIME_LIMIT_SECONDS,
} from './constants/gameConfig';
import {
    createEmptyBoard,
    dropToken,
    findWinningCells,
    getNextPlayer,
    getRandomAvailableColumn,
    isBoardFull,
    removeToken,
} from './utils/gameLogic';
import GameSetup from './components/GameSetup';
import GameHeader from './components/GameHeader';
import Board from './components/Board';
import FeaturesModal from './components/FeaturesModal';

function App() {
    const [isGameStarted, setIsGameStarted] = useState(false);
    const [isFeaturesOpen, setIsFeaturesOpen] = useState(false);
    const [gameMode, setGameMode] = useState(GAME_MODES.PVP);
    const [boardSize, setBoardSize] = useState({
        rows: DEFAULT_ROWS,
        cols: DEFAULT_COLS,
    });
    const [playersMeta, setPlayersMeta] = useState(DEFAULT_PLAYER_META);

    const [board, setBoard] = useState(createEmptyBoard(DEFAULT_ROWS, DEFAULT_COLS));
    const [currentPlayer, setCurrentPlayer] = useState(PLAYERS.ONE);
    const [gameStatus, setGameStatus] = useState(GAME_STATUS.PLAYING);
    const [winner, setWinner] = useState(null);
    const [winningCells, setWinningCells] = useState([]);
    const [pendingMove, setPendingMove] = useState(null);
    const [undoMove, setUndoMove] = useState(null);
    const [undoTimeLeft, setUndoTimeLeft] = useState(UNDO_TIME_LIMIT_SECONDS);
    const [hasUsedUndoThisTurn, setHasUsedUndoThisTurn] = useState(false);
    const [timeLeft, setTimeLeft] = useState(TURN_TIME_LIMIT_SECONDS);

    const isGameOver = gameStatus !== GAME_STATUS.PLAYING;
    const isDropping = pendingMove !== null;
    const isUndoWindow = undoMove !== null;
    const isComputerTurn = gameMode === GAME_MODES.COMPUTER && currentPlayer === PLAYERS.TWO;
    const isBoardLocked = isGameOver || isDropping || isComputerTurn || isUndoWindow || isFeaturesOpen;

    useEffect(() => {
        if (!isGameStarted || isBoardLocked) {
            return;
        }

        if (timeLeft <= 0) {
            setCurrentPlayer(getNextPlayer(currentPlayer));
            setHasUsedUndoThisTurn(false);
            setTimeLeft(TURN_TIME_LIMIT_SECONDS);
            return;
        }

        const timerId = setTimeout(() => {
            setTimeLeft(timeLeft - 1);
        }, ONE_SECOND_MS);

        return () => clearTimeout(timerId);
    }, [isGameStarted, isBoardLocked, timeLeft, currentPlayer]);

    useEffect(() => {
        if (!isGameStarted || isGameOver || !undoMove || isFeaturesOpen) {
            return;
        }

        if (undoTimeLeft <= 0) {
            const nextPlayer = getNextPlayer(undoMove.player);
            setUndoMove(null);
            setCurrentPlayer(nextPlayer);
            setHasUsedUndoThisTurn(false);
            setTimeLeft(TURN_TIME_LIMIT_SECONDS);
            return;
        }

        const timerId = setTimeout(() => {
            setUndoTimeLeft(undoTimeLeft - 1);
        }, ONE_SECOND_MS);

        return () => clearTimeout(timerId);
    }, [isGameStarted, isGameOver, undoMove, undoTimeLeft, isFeaturesOpen]);

    useEffect(() => {
        if (!isGameStarted || isGameOver || isDropping || !isComputerTurn || isUndoWindow || isFeaturesOpen) {
            return;
        }

        const timerId = setTimeout(() => {
            const chosenCol = getRandomAvailableColumn(board);
            if (chosenCol === INVALID_COL) {
                return;
            }

            const moveResult = dropToken(board, chosenCol, PLAYERS.TWO);
            if (!moveResult) {
                return;
            }

            setBoard(moveResult.board);
            setPendingMove({
                board: moveResult.board,
                row: moveResult.row,
                col: moveResult.col,
                player: PLAYERS.TWO,
            });
        }, COMPUTER_THINK_DELAY_MS);

        return () => clearTimeout(timerId);
    }, [isGameStarted, isGameOver, isDropping, isComputerTurn, isUndoWindow, isFeaturesOpen, board]);

    useEffect(() => {
        if (!pendingMove) {
            return;
        }

        const dropDurationMs =
            Math.round((DROP_BASE_DURATION_SEC + pendingMove.row * DROP_STEP_DURATION_SEC) * ONE_SECOND_MS) +
            DROP_COMPLETE_BUFFER_MS;

        const timerId = setTimeout(() => {
            const winLine = findWinningCells(
                pendingMove.board,
                pendingMove.row,
                pendingMove.col,
                pendingMove.player
            );

            setPendingMove(null);

            if (winLine) {
                setWinningCells(winLine);
                setWinner(pendingMove.player);
                setGameStatus(GAME_STATUS.WON);
                return;
            }

            if (isBoardFull(pendingMove.board)) {
                setGameStatus(GAME_STATUS.DRAW);
                return;
            }

            const isComputerMove =
                gameMode === GAME_MODES.COMPUTER && pendingMove.player === PLAYERS.TWO;

            if (isComputerMove || hasUsedUndoThisTurn) {
                setCurrentPlayer(getNextPlayer(pendingMove.player));
                setHasUsedUndoThisTurn(false);
                setTimeLeft(TURN_TIME_LIMIT_SECONDS);
                return;
            }

            setUndoMove({
                row: pendingMove.row,
                col: pendingMove.col,
                player: pendingMove.player,
            });
            setUndoTimeLeft(UNDO_TIME_LIMIT_SECONDS);
        }, dropDurationMs);

        return () => clearTimeout(timerId);
    }, [pendingMove, gameMode, hasUsedUndoThisTurn]);

    function resetMatchState(rows, cols) {
        setBoard(createEmptyBoard(rows, cols));
        setCurrentPlayer(PLAYERS.ONE);
        setGameStatus(GAME_STATUS.PLAYING);
        setWinner(null);
        setWinningCells([]);
        setPendingMove(null);
        setUndoMove(null);
        setUndoTimeLeft(UNDO_TIME_LIMIT_SECONDS);
        setHasUsedUndoThisTurn(false);
        setTimeLeft(TURN_TIME_LIMIT_SECONDS);
    }

    function handleStartGame(settings) {
        const isVsComputer = settings.gameMode === GAME_MODES.COMPUTER;
        const updatedPlayersMeta = {
            [PLAYERS.ONE]: {
                name: 'Player 1',
                color: settings.playerOneColor,
            },
            [PLAYERS.TWO]: {
                name: isVsComputer ? 'Computer' : 'Player 2',
                color: settings.playerTwoColor,
            },
        };

        setGameMode(settings.gameMode);
        setBoardSize({ rows: settings.rows, cols: settings.cols });
        setPlayersMeta(updatedPlayersMeta);
        resetMatchState(settings.rows, settings.cols);
        setIsGameStarted(true);
    }

    function handleColumnClick(colIndex) {
        if (isBoardLocked) {
            return;
        }

        const moveResult = dropToken(board, colIndex, currentPlayer);
        if (!moveResult) {
            return;
        }

        setBoard(moveResult.board);
        setPendingMove({
            board: moveResult.board,
            row: moveResult.row,
            col: moveResult.col,
            player: currentPlayer,
        });
    }

    function handleUndo() {
        if (!undoMove || isGameOver || isDropping) {
            return;
        }

        const restoredBoard = removeToken(board, undoMove.row, undoMove.col);
        setBoard(restoredBoard);
        setUndoMove(null);
        setHasUsedUndoThisTurn(true);
        setCurrentPlayer(undoMove.player);
        setTimeLeft(TURN_TIME_LIMIT_SECONDS);
    }

    function handleRestart() {
        resetMatchState(boardSize.rows, boardSize.cols);
    }

    function handleOpenSetup() {
        setPendingMove(null);
        setUndoMove(null);
        setHasUsedUndoThisTurn(false);
        setIsGameStarted(false);
    }

    return (
        <div className="app">
            {!isGameStarted ? (
                <GameSetup
                    initialGameMode={gameMode}
                    initialRows={boardSize.rows}
                    initialCols={boardSize.cols}
                    initialPlayersMeta={playersMeta}
                    onStartGame={handleStartGame}
                    onOpenFeatures={() => setIsFeaturesOpen(true)}
                />
            ) : (
                <>
                    <GameHeader
                        currentPlayer={currentPlayer}
                        winner={winner}
                        gameStatus={gameStatus}
                        playersMeta={playersMeta}
                        timeLeft={timeLeft}
                        isComputerTurn={isComputerTurn}
                        isUndoWindow={isUndoWindow}
                        undoTimeLeft={undoTimeLeft}
                        onUndo={handleUndo}
                        onRestart={handleRestart}
                        onOpenSetup={handleOpenSetup}
                        onOpenFeatures={() => setIsFeaturesOpen(true)}
                    />

                    <Board
                        board={board}
                        playersMeta={playersMeta}
                        currentPlayer={currentPlayer}
                        winningCells={winningCells}
                        lastMove={pendingMove}
                        isLocked={isBoardLocked}
                        onColumnClick={handleColumnClick}
                    />
                </>
            )}

            {isFeaturesOpen && (
                <FeaturesModal onClose={() => setIsFeaturesOpen(false)} />
            )}
        </div>
    );
}

export default App;