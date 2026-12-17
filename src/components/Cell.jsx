import {
    CELL_VERTICAL_OFFSET_PX,
    DROP_BASE_DURATION_SEC,
    DROP_STEP_DURATION_SEC,
    EMPTY_CELL,
} from '../constants/gameConfig';

function Cell({
                  value,
                  playersMeta,
                  rowIndex,
                  isWinning,
                  isLastMove,
                  isHovered,
                  isDisabled,
                  onClick,
                  onMouseEnter,
              }) {
    const hasToken = value !== EMPTY_CELL;
    const shouldAnimateDrop = isLastMove && hasToken;

    let cellClassName = 'cell';
    if (isDisabled) {
        cellClassName += ' cell-disabled';
    }
    if (isHovered && !isDisabled) {
        cellClassName += ' cell-hovered';
    }

    let tokenClassName = 'token';
    if (shouldAnimateDrop) {
        tokenClassName += ' token-dropping';
    }
    if (isWinning) {
        tokenClassName += ' token-winning';
    }

    const tokenStyle = {};
    if (hasToken && playersMeta[value]) {
        tokenStyle.backgroundColor = playersMeta[value].color;
    }
    if (shouldAnimateDrop) {
        const rowsToFall = rowIndex + 1;
        const dropDuration = DROP_BASE_DURATION_SEC + rowIndex * DROP_STEP_DURATION_SEC;
        tokenStyle['--drop-distance'] = `calc(-${rowsToFall} * (100% + ${CELL_VERTICAL_OFFSET_PX}px))`;
        tokenStyle.animationDuration = `${dropDuration}s`;
    }

    function handleClick() {
        if (isDisabled) {
            return;
        }
        onClick();
    }

    return (
        <button
            type="button"
            className={cellClassName}
            onClick={handleClick}
            onMouseEnter={onMouseEnter}
        >
            <span className="cell-hole" />
            {hasToken && <span className={tokenClassName} style={tokenStyle} />}
        </button>
    );
}

export default Cell;