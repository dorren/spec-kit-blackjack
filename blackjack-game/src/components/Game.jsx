/**
 * Game.jsx
 * 
 * Main game container component.
 * Manages overall game flow and phase-based rendering.
 * 
 * Reference: specs/001-blackjack-game/contracts/react-contracts.md
 */

import { useGameState } from '../hooks/useGameState'
import BettingPhase from './BettingPhase'
import GameTable from './GameTable'
import Controls from './Controls'
import GameResult from './GameResult'
import '../styles/Game.css'

export default function Game() {
  const {
    state: {
      bankroll,
      gamePhase,
      currentGame,
      selectedBetAmount,
      errorMessage
    },
    placeBet,
    hit,
    stand,
    newHand,
    restartSession
  } = useGameState()

  return (
    <div className="game-container">
      <header className="game-header">
        <h1>Blackjack</h1>
        <div className="bankroll-display">
          <span className="label">Bankroll:</span>
          <span className="amount">${bankroll}</span>
        </div>
      </header>

      <main className="game-main">
        {errorMessage && (
          <div className="error-message" role="alert">
            {errorMessage}
          </div>
        )}

        {gamePhase === 'betting' && (
          <BettingPhase onBet={placeBet} maxBet={bankroll} />
        )}

        {(gamePhase === 'dealing' || 
          gamePhase === 'playerTurn' || 
          gamePhase === 'dealerTurn' || 
          gamePhase === 'complete') && 
          currentGame && (
          <>
            <GameTable 
              game={currentGame}
              dealerHidden={gamePhase === 'playerTurn'}
            />

            {gamePhase === 'playerTurn' && (
              <Controls onHit={hit} onStand={stand} />
            )}

            {gamePhase === 'complete' && (
              <GameResult 
                game={currentGame}
                onPlayAgain={newHand}
              />
            )}
          </>
        )}
      </main>

      <footer className="game-footer">
        <button 
          className="restart-button"
          onClick={() => restartSession()}
        >
          Restart Session
        </button>
      </footer>
    </div>
  )
}
