/**
 * GameTable.jsx
 * 
 * Game table display component.
 * Shows dealer and player hands with card management.
 * 
 * Reference: specs/001-blackjack-game/contracts/react-contracts.md
 */

import Card from './Card'
import '../styles/GameTable.css'

export default function GameTable({ game, dealerHidden = false }) {
  if (!game) return null

  const dealerCards = game.dealerHand.cards
  const playerCards = game.playerHand.cards

  return (
    <div className="game-table">
      {/* Bet Display */}
      <div className="bet-display">
        <span className="bet-label">Current Bet:</span>
        <span className="bet-amount">${game.betAmount}</span>
      </div>

      {/* Dealer section */}
      <div className="hand-section dealer-section">
        <h3 className="hand-title">Dealer</h3>
        <div className="hand-cards">
          {dealerCards.map((card, index) => {
            const isHidden = dealerHidden && index === 1
            return (
              <Card
                key={`${index}-${card.suit}-${card.rank}`}
                suit={card.suit}
                rank={card.rank}
                value={card.value}
                hidden={isHidden}
              />
            )
          })}
        </div>
        <div className="hand-info">
          <div className="hand-value">
            Value: <span className="value">{game.dealerHand.value}</span>
          </div>
          {game.dealerHand.status && (
            <div className="hand-status">{game.dealerHand.status.toUpperCase()}</div>
          )}
          {game.dealerHand.isBust && (
            <div className="status-bust">BUST</div>
          )}
          {game.dealerHand.isBlackjack && (
            <div className="status-blackjack">BLACKJACK</div>
          )}
        </div>
      </div>

      {/* Player section */}
      <div className="hand-section player-section">
        <h3 className="hand-title">You</h3>
        <div className="hand-cards">
          {playerCards.map((card, index) => (
            <Card
              key={`${index}-${card.suit}-${card.rank}`}
              suit={card.suit}
              rank={card.rank}
              value={card.value}
              hidden={false}
            />
          ))}
        </div>
        <div className="hand-info">
          <div className="hand-value">
            Value: <span className="value">{game.playerHand.value}</span>
          </div>
          {game.playerHand.status && (
            <div className="hand-status">{game.playerHand.status.toUpperCase()}</div>
          )}
          {game.playerHand.isBust && (
            <div className="status-bust">BUST</div>
          )}
          {game.playerHand.isBlackjack && (
            <div className="status-blackjack">BLACKJACK</div>
          )}
        </div>
      </div>
    </div>
  )
}
