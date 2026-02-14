import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import Card from '../../src/components/Card'

/**
 * Card Component Contract Tests
 * 
 * Individual card display with suit, rank, value.
 * 
 * Reference: specs/001-blackjack-game/contracts/react-contracts.md
 */

describe('Card Component', () => {
  describe('Card Rendering', () => {
    it('renders card with suit and rank', () => {
      const card = { suit: 'Hearts', rank: 'Ace', value: 1, id: 'H-A' }
      render(<Card card={card} hidden={false} />)

      expect(screen.getByText(/hearts|♥|H/i)).toBeInTheDocument()
      expect(screen.getByText(/Ace|A/i)).toBeInTheDocument()
    })

    it('displays card value', () => {
      const card = { suit: 'Diamonds', rank: '5', value: 5, id: 'D-5' }
      render(<Card card={card} hidden={false} />)

      expect(screen.getByText(/5/)).toBeInTheDocument()
    })

    it('displays all card ranks correctly', () => {
      const ranks = ['Ace', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Jack', 'Queen', 'King']

      ranks.forEach((rank) => {
        const card = { suit: 'Hearts', rank, value: 10, id: `H-${rank[0]}` }
        const { unmount } = render(<Card card={card} hidden={false} />)

        expect(screen.getByText(new RegExp(rank, 'i'))).toBeInTheDocument()
        unmount()
      })
    })

    it('displays all suits correctly', () => {
      const suits = ['Hearts', 'Diamonds', 'Clubs', 'Spades']

      suits.forEach((suit) => {
        const card = { suit, rank: 'Ace', value: 1, id: `${suit[0]}-A` }
        const { unmount } = render(<Card card={card} hidden={false} />)

        expect(screen.getByText(new RegExp(suit, 'i'))).toBeInTheDocument()
        unmount()
      })
    })
  })

  describe('Hidden Card', () => {
    it('renders hidden card when hidden prop is true', () => {
      const card = { suit: 'Hearts', rank: 'King', value: 10, id: 'H-K' }
      render(<Card card={card} hidden={true} />)

      expect(screen.getByText(/hidden|back|cover/i)).toBeInTheDocument()
    })

    it('does not show rank and suit when hidden', () => {
      const card = { suit: 'Hearts', rank: 'King', value: 10, id: 'H-K' }
      render(<Card card={card} hidden={true} />)

      expect(screen.queryByText(/King/i)).not.toBeInTheDocument()
    })

    it('shows card details when hidden is false', () => {
      const card = { suit: 'Hearts', rank: 'King', value: 10, id: 'H-K' }
      render(<Card card={card} hidden={false} />)

      expect(screen.getByText(/King/i)).toBeInTheDocument()
    })
  })

  describe('Card Styling', () => {
    it('applies correct color for red suits (Hearts, Diamonds)', () => {
      const cardHearts = { suit: 'Hearts', rank: 'King', value: 10, id: 'H-K' }
      const { rerender } = render(<Card card={cardHearts} hidden={false} />)
      let container = screen.getByText(/Hearts/i).closest('div')
      expect(container).toHaveClass('red')

      const cardDiamonds = { suit: 'Diamonds', rank: 'Queen', value: 10, id: 'D-Q' }
      rerender(<Card card={cardDiamonds} hidden={false} />)
      container = screen.getByText(/Diamonds/i).closest('div')
      expect(container).toHaveClass('red')
    })

    it('applies correct color for black suits (Clubs, Spades)', () => {
      const cardClubs = { suit: 'Clubs', rank: 'Jack', value: 10, id: 'C-J' }
      const { rerender } = render(<Card card={cardClubs} hidden={false} />)
      let container = screen.getByText(/Clubs/i).closest('div')
      expect(container).toHaveClass('black')

      const cardSpades = { suit: 'Spades', rank: 'King', value: 10, id: 'S-K' }
      rerender(<Card card={cardSpades} hidden={false} />)
      container = screen.getByText(/Spades/i).closest('div')
      expect(container).toHaveClass('black')
    })
  })
})
