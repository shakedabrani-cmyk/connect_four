import { GAME_STATUS, TIMER_WARNING_THRESHOLD_SECONDS } from '../constants/gameConfig';

function GameHeader({
                        currentPlayer,
                        winner,
                        gameStatus,
                        playersMeta,
                        timeLeft,
                        isComputerTurn,
                        isUndoWindow,
                        undoTimeLeft,
                        onUndo,
                        onRestart,
                        onOpenSetup,
                        onOpenFeatures,
                    }) {
    const activePlayer = playersMeta[currentPlayer];
    const winnerPlayer = winner ? playersMeta[winner] : null;
    const isPlaying = gameStatus === GAME_STATUS.PLAYING;
    const isLowTime = timeLeft <= TIMER_WARNING_THRESHOLD_SECONDS;

    function renderStatusMessage() {
        if (gameStatus === GAME_STATUS.WON && winnerPlayer) {
            return (
                <div className="status-badge status-win">
          <span
              className="status-dot"
              style={{ backgroundColor: winnerPlayer.color }}
          />
                    <span>{winnerPlayer.name} Wins!</span>
                </div>
            );
        }

        if (gameStatus === GAME_STATUS.DRAW) {
            return (
                <div className="status-badge status-draw">
                    <span>It's a Draw!</span>
                </div>
            );
        }

        return (
            <div className="status-badge">
        <span
            className="status-dot"
            style={{ backgroundColor: activePlayer.color }}
        />
                <span>{activePlayer.name}'s Turn</span>
            </div>
        );
    }

    function renderTurnIndicator() {
        if (!isPlaying) {
            return null;
        }

        if (isUndoWindow) {
            return (
                <button type="button" className="btn-undo" onClick={onUndo}>
                    Undo ({undoTimeLeft}s)
                </button>
            );
        }

        if (isComputerTurn) {
            return <span className="thinking-badge">Thinking...</span>;
        }

        let timerClass = 'turn-timer';
        if (isLowTime) {
            timerClass += ' turn-timer-warning';
        }

        return <span className={timerClass}>{timeLeft}s</span>;
    }

    return (
        <header className="game-header">
            <h1 className="game-title">Connect Four</h1>
            <p className="game-subtitle">Click any column to drop your token</p>

            <div className="status-bar">
                <div className="status-info">
                    {renderStatusMessage()}
                    {renderTurnIndicator()}
                </div>

                <div className="header-actions">
                    <button type="button" className="btn-secondary" onClick={onOpenFeatures}>
                        Features
                    </button>
                    <button type="button" className="btn-secondary" onClick={onOpenSetup}>
                        Settings
                    </button>
                    <button type="button" className="btn-primary" onClick={onRestart}>
                        New Game
                    </button>
                </div>
            </div>
        </header>
    );
}

export default GameHeader;