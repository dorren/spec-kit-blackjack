/**
 * Controls.jsx
 * 
 * Player action buttons component.
 * Provides Hit and Stand controls during player turn.
 * 
 * Reference: specs/001-blackjack-game/contracts/react-contracts.md
 */

import '../styles/Controls.css'

export default function Controls({ 
  onHit, 
  onStand, 
  disabled = false 
}) {
  return (
    <div className="controls">
      <button
        className="control-button hit-button"
        onClick={onHit}
        disabled={disabled}
        data-testid="hit-button"
      >
        Hit
      </button>
      
      <button
        className="control-button stand-button"
        onClick={onStand}
        disabled={disabled}
        data-testid="stand-button"
      >
        Stand
      </button>
    </div>
  )
}
