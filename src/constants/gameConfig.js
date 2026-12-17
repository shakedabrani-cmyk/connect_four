export const DEFAULT_ROWS = 6;
export const DEFAULT_COLS = 7;
export const MIN_ROWS = 4;
export const MAX_ROWS = 9;
export const MIN_COLS = 4;
export const MAX_COLS = 10;
export const WIN_LENGTH = 4;

export const TURN_TIME_LIMIT_SECONDS = 10;
export const UNDO_TIME_LIMIT_SECONDS = 5;
export const TIMER_WARNING_THRESHOLD_SECONDS = 3;
export const ONE_SECOND_MS = 1000;
export const COMPUTER_THINK_DELAY_MS = 3000;

export const DROP_BASE_DURATION_SEC = 0.2;
export const DROP_STEP_DURATION_SEC = 0.055;
export const DROP_COMPLETE_BUFFER_MS = 40;
export const CELL_VERTICAL_OFFSET_PX = 14;

export const EMPTY_CELL = null;
export const INVALID_ROW = -1;
export const INVALID_COL = -1;

export const PLAYERS = {
    ONE: 1,
    TWO: 2,
};

export const GAME_MODES = {
    PVP: 'pvp',
    COMPUTER: 'computer',
};

export const COLOR_OPTIONS = [
    { name: 'Red', value: '#ef4444' },
    { name: 'Yellow', value: '#facc15' },
    { name: 'Green', value: '#22c55e' },
    { name: 'Orange', value: '#f97316' },
    { name: 'Purple', value: '#a855f7' },
    { name: 'Pink', value: '#ec4899' },
];

export const DEFAULT_PLAYER_META = {
    [PLAYERS.ONE]: {
        name: 'Player 1',
        color: COLOR_OPTIONS[0].value,
    },
    [PLAYERS.TWO]: {
        name: 'Player 2',
        color: COLOR_OPTIONS[1].value,
    },
};

export const GAME_STATUS = {
    PLAYING: 'playing',
    WON: 'won',
    DRAW: 'draw',
};

export const WIN_DIRECTIONS = [
    { dRow: 0, dCol: 1 },
    { dRow: 1, dCol: 0 },
    { dRow: 1, dCol: 1 },
    { dRow: -1, dCol: 1 },
];

export const IMPLEMENTED_FEATURES = [
    {
        id: 1,
        title: 'Undo Move',
        description: 'Take back your last move within 5 seconds (once per turn).',
    },
    {
        id: 2,
        title: 'Board Size',
        description: 'Choose the number of rows and columns before starting.',
    },
    {
        id: 3,
        title: 'Player vs Computer',
        description: 'Play against the computer.',
    },
    {
        id: 4,
        title: 'Player Colors',
        description: 'Choose a different color for each player.',
    },
    {
        id: 5,
        title: 'Turn Timer',
        description: 'Each player has 10 seconds per turn before the turn switches.',
    },
    {
        id: 6,
        title: 'Drop Animation',
        description: 'Tokens fall from the top into their spot on the board.',
    },
];