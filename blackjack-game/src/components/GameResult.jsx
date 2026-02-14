/**
 * GameResult.jsx
 * 
 * Game result display component.
 * Shows outcome, payout, and play again action.
 * 
 * Reference: specs/001-blackjack-game/contracts/react-contracts.md
 */

import '../styles/GameResult.css'

const RESULT_MESSAGES = {
  'playerWin': 'You Win!',
  'dealerWin': 'Dealer Wins',
  'push': 'Push',
  'playerBust': 'You Bust - Dealer Wins',
  'dealerBust': 'Dealer Busts - You Win!'
}

export default function GameResult({ game, onPlayAgain }) {
  if (!game || !game.result) return null

  const resultMessage = RESULT_MESSAGES[game.result] || 'Game Over'
  const isWin = game.result === 'playerWin' || game.result === 'dealerBust'
  const isPush = game.result === 'push'
  const payoutDisplay = game.payout > 0 ? `+${game.payout}` : game.payout

  return (
    <div className={`game-result result-${game.result}`}>
      <div className="result-message">
        <h2>{resultMessage}</h2>
      </div>

      <div className="result-details">
        <div className="bet-recap">
          <span>You bet:</span>
          <span className="bet-amount">${game.betAmount}</span>
        </div>

        <div className="hands-comparison">
          <div className="hand-result">
            <h4>Your Hand</h4>
            <div className="hand-value">{game.playerHand.value}</div>
            {game.playerHand.isBlackjack && (
              <div className="blackjack-badge">BLACKJACK</div>
            )}
            {game.playerHand.isBust && (
              <div className="bust-badge">BUST</div>
            )}
          </div>

          <div className="hand-result">
            <h4>Dealer's Hand</h4>
            <div className="hand-value">{game.dealerHand.value}</div>
            {game.dealerHand.isBlackjack && (
              <div className="blackjack-badge">BLACKJACK</div>
            )}
            {game.dealerHand.isBust && (
              <div className="bust-badge">BUST</div>
            )}
          </div>
        </div>

        <div className="payout-info">
          <div className={`payout ${isPush ? 'payout-push' : isWin ? 'payout-win' : 'payout-loss'}`}>
            {isPush && 'Push'}
            {isWin && `${payoutDisplay}`}
            {!isWin && !isPush && `${payoutDisplay}`}
          </div>
        </div>
      </div>

      <button
        className="play-again-button"
        onClick={onPlayAgain}
        data-testid="play-again-button"
      >
        Play Again
      </button>
    </div>
  )
}
