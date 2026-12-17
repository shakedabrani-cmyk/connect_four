import { useState } from 'react';
import {
    COLOR_OPTIONS,
    GAME_MODES,
    MAX_COLS,
    MAX_ROWS,
    MIN_COLS,
    MIN_ROWS,
    PLAYERS,
} from '../constants/gameConfig';

function createNumberRange(min, max) {
    const numbers = [];
    for (let i = min; i <= max; i++) {
        numbers.push(i);
    }
    return numbers;
}

const ROW_CHOICES = createNumberRange(MIN_ROWS, MAX_ROWS);
const COL_CHOICES = createNumberRange(MIN_COLS, MAX_COLS);

function GameSetup({
                       initialGameMode,
                       initialRows,
                       initialCols,
                       initialPlayersMeta,
                       onStartGame,
                       onOpenFeatures,
                   }) {
    const [gameMode, setGameMode] = useState(initialGameMode);
    const [rows, setRows] = useState(initialRows);
    const [cols, setCols] = useState(initialCols);
    const [playerOneColor, setPlayerOneColor] = useState(initialPlayersMeta[PLAYERS.ONE].color);
    const [playerTwoColor, setPlayerTwoColor] = useState(initialPlayersMeta[PLAYERS.TWO].color);

    const isVsComputer = gameMode === GAME_MODES.COMPUTER;
    const secondPlayerLabel = isVsComputer ? 'Computer Color' : 'Player 2 Color';

    let pvpButtonClass = 'mode-option';
    if (!isVsComputer) {
        pvpButtonClass += ' mode-option-selected';
    }

    let computerButtonClass = 'mode-option';
    if (isVsComputer) {
        computerButtonClass += ' mode-option-selected';
    }

    function handleSubmit(event) {
        event.preventDefault();
        if (playerOneColor === playerTwoColor) {
            return;
        }

        onStartGame({
            gameMode,
            rows,
            cols,
            playerOneColor,
            playerTwoColor,
        });
    }

    function renderColorPicker(label, selectedColor, disabledColor, onSelectColor) {
        return (
            <div className="color-picker-group">
                <span className="setup-label">{label}</span>
                <div className="color-options">
                    {COLOR_OPTIONS.map((option) => {
                        const isSelected = selectedColor === option.value;
                        const isTaken = disabledColor === option.value;

                        let buttonClass = 'color-option';
                        if (isSelected) {
                            buttonClass += ' color-option-selected';
                        }
                        if (isTaken) {
                            buttonClass += ' color-option-taken';
                        }

                        return (
                            <button
                                key={option.value}
                                type="button"
                                className={buttonClass}
                                disabled={isTaken}
                                onClick={() => onSelectColor(option.value)}
                            >
                <span
                    className="color-swatch"
                    style={{ backgroundColor: option.value }}
                />
                                <span>{option.name}</span>
                            </button>
                        );
                    })}
                </div>
            </div>
        );
    }

    return (
        <div className="setup-card">
            <h1 className="game-title">Connect Four</h1>
            <p className="game-subtitle">Choose game mode, board size, and player colors</p>

            <form className="setup-form" onSubmit={handleSubmit}>
                <div className="setup-section">
                    <h2 className="setup-section-title">Game Mode</h2>
                    <div className="mode-options">
                        <button
                            type="button"
                            className={pvpButtonClass}
                            onClick={() => setGameMode(GAME_MODES.PVP)}
                        >
                            Player vs Player
                        </button>
                        <button
                            type="button"
                            className={computerButtonClass}
                            onClick={() => setGameMode(GAME_MODES.COMPUTER)}
                        >
                            Player vs Computer
                        </button>
                    </div>
                </div>

                <div className="setup-section">
                    <h2 className="setup-section-title">Board Size</h2>
                    <div className="size-selectors">
                        <label className="select-field">
                            <span className="setup-label">Rows (Height)</span>
                            <select
                                value={rows}
                                onChange={(e) => setRows(Number(e.target.value))}
                            >
                                {ROW_CHOICES.map((num) => (
                                    <option key={num} value={num}>
                                        {num} rows
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="select-field">
                            <span className="setup-label">Columns (Width)</span>
                            <select
                                value={cols}
                                onChange={(e) => setCols(Number(e.target.value))}
                            >
                                {COL_CHOICES.map((num) => (
                                    <option key={num} value={num}>
                                        {num} columns
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>
                </div>

                <div className="setup-section">
                    <h2 className="setup-section-title">Player Colors</h2>
                    {renderColorPicker('Player 1 Color', playerOneColor, playerTwoColor, setPlayerOneColor)}
                    {renderColorPicker(secondPlayerLabel, playerTwoColor, playerOneColor, setPlayerTwoColor)}
                </div>

                <div className="setup-actions">
                    <button type="button" className="btn-secondary btn-features-setup" onClick={onOpenFeatures}>
                        Features
                    </button>
                    <button type="submit" className="btn-primary btn-start">
                        Start Game
                    </button>
                </div>
            </form>
        </div>
    );
}

export default GameSetup;