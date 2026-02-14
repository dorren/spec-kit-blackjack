/**
 * Card.jsx
 * 
 * Individual card display component.
 * Shows suit, rank, and value with proper styling.
 * 
 * Reference: specs/001-blackjack-game/contracts/react-contracts.md
 */

import '../styles/Card.css'

const SUIT_SYMBOLS = {
  'Hearts': '♥',
  'Diamonds': '♦',
  'Clubs': '♣',
  'Spades': '♠'
}

const RANK_DISPLAY = {
  'Ace': 'A',
  'Two': '2',
  'Three': '3',
  'Four': '4',
  'Five': '5',
  'Six': '6',
  'Seven': '7',
  'Eight': '8',
  'Nine': '9',
  'Ten': '10',
  'Jack': 'J',
  'Queen': 'Q',
  'King': 'K'
}

export default function Card({ suit, rank, value, hidden = false }) {
  if (hidden) {
    return (
      <div className="card card-hidden" data-testid="card-hidden">
        <div className="card-back">
          <span>🂠</span>
        </div>
      </div>
    )
  }

  const suitSymbol = SUIT_SYMBOLS[suit] || suit
  const rankDisplay = RANK_DISPLAY[rank] || rank
  const isRed = suit === 'Hearts' || suit === 'Diamonds'
  const cardColor = isRed ? 'red' : 'black'

  return (
    <div 
      className={`card card-${cardColor}`}
      data-suit={suit}
      data-rank={rank}
      data-testid={`card-${suit}-${rank}`}
    >
      <div className="card-corner top-left">
        <div className="rank">{rankDisplay}</div>
        <div className="suit">{suitSymbol}</div>
      </div>
      
      <center className="card-center">
        <div className="suit-large">{suitSymbol}</div>
      </center>

      <div className="card-corner bottom-right">
        <div className="rank">{rankDisplay}</div>
        <div className="suit">{suitSymbol}</div>
      </div>

      <div className="card-value" data-testid="card-value">
        {value}
      </div>
    </div>
  )
}
