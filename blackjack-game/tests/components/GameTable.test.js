import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import GameTable from '../../src/components/GameTable'
import { createDeck } from '../../src/services/cardService'
import { shuffle, dealCard } from '../../src/services/deckService'

/**
 * GameTable Component Contract Tests
 * 
 * Display dealer and player hands with values and status.
 * 
 * Reference: specs/001-blackjack-game/contracts/react-contracts.md
 */

describe('GameTable Component', () => {
  describe('Render Layout', () => {
    it('renders dealer section', () => {
      const deck = createDeck()
      shuffle(deck)
      const game = {
        dealerHand: {
          cards: [dealCard(deck), dealCard(deck)],
          value: 15,
          isBust: false,
          isBlackjack: false
        },
        playerHand: {
          cards: [dealCard(deck), dealCard(deck)],
          value: 18,
          isBust: false,
          isBlackjack: false
        }
      }

      render(<GameTable game={game} dealerHidden={false} />)
      expect(screen.getByText(/dealer/i)).toBeInTheDocument()
    })

    it('renders player section', () => {
      const deck = createDeck()
      shuffle(deck)
      const game = {
        dealerHand: {
          cards: [dealCard(deck), dealCard(deck)],
          value: 15,
          isBust: false,
          isBlackjack: false
        },
        playerHand: {
          cards: [dealCard(deck), dealCard(deck)],
          value: 18,
          isBust: false,
          isBlackjack: false
        }
      }

      render(<GameTable game={game} dealerHidden={false} />)
      expect(screen.getByText(/player/i)).toBeInTheDocument()
    })
  })

  describe('Card Display', () => {
    it('displays all player cards', () => {
      const deck = createDeck()
      shuffle(deck)
      const playerCards = [dealCard(deck), dealCard(deck), dealCard(deck)]
      const game = {
        dealerHand: {
          cards: [dealCard(deck), dealCard(deck)],
          value: 15,
          isBust: false,
          isBlackjack: false
        },
        playerHand: {
          cards: playerCards,
          value: 18,
          isBust: false,
          isBlackjack: false
        }
      }

      render(<GameTable game={game} dealerHidden={false} />)
      const cards = screen.getAllByTestId('card')
      expect(cards.length).toBeGreaterThanOrEqual(3) // At least player's 3 cards
    })

    it('hides dealer second card when dealerHidden is true', () => {
      const deck = createDeck()
      shuffle(deck)
      const game = {
        dealerHand: {
          cards: [dealCard(deck), dealCard(deck)],
          value: 15,
          isBust: false,
          isBlackjack: false
        },
        playerHand: {
          cards: [dealCard(deck), dealCard(deck)],
          value: 18,
          isBust: false,
          isBlackjack: false
        }
      }

      const { rerender } = render(<GameTable game={game} dealerHidden={true} />)
      let dealerCards = screen.getAllByTestId('card-dealer')
      expect(dealerCards.length).toBeLessThanOrEqual(2)

      // Rerender with dealerHidden false
      rerender(<GameTable game={game} dealerHidden={false} />)
      dealerCards = screen.getAllByTestId('card-dealer')
      expect(dealerCards.length).toBeGreaterThanOrEqual(2)
    })
  })

  describe('Hand Values Display', () => {
    it('displays both dealer and player hand totals', () => {
      const deck = createDeck()
      shuffle(deck)
      const game = {
        dealerHand: {
          cards: [dealCard(deck), dealCard(deck)],
          value: 17,
          isBust: false,
          isBlackjack: false
        },
        playerHand: {
          cards: [dealCard(deck), dealCard(deck)],
          value: 20,
          isBust: false,
          isBlackjack: false
        }
      }

      render(<GameTable game={game} dealerHidden={false} />)
      expect(screen.getByText(/17|20/)).toBeInTheDocument()
    })

    it('displays bust status when player busts', () => {
      const deck = createDeck()
      shuffle(deck)
      const game = {
        dealerHand: {
          cards: [dealCard(deck), dealCard(deck)],
          value: 17,
          isBust: false,
          isBlackjack: false
        },
        playerHand: {
          cards: [dealCard(deck), dealCard(deck), dealCard(deck)],
          value: 25,
          isBust: true,
          isBlackjack: false
        }
      }

      render(<GameTable game={game} dealerHidden={false} />)
      expect(screen.getByText(/bust/i)).toBeInTheDocument()
    })

    it('displays blackjack status when applicable', () => {
      const deck = createDeck()
      shuffle(deck)
      const game = {
        dealerHand: {
          cards: [dealCard(deck), dealCard(deck)],
          value: 17,
          isBust: false,
          isBlackjack: false
        },
        playerHand: {
          cards: [dealCard(deck), dealCard(deck)],
          value: 21,
          isBust: false,
          isBlackjack: true
        }
      }

      render(<GameTable game={game} dealerHidden={false} />)
      expect(screen.getByText(/blackjack/i)).toBeInTheDocument()
    })

    it('displays stand status', () => {
      const deck = createDeck()
      shuffle(deck)
      const game = {
        dealerHand: {
          cards: [dealCard(deck), dealCard(deck)],
          value: 17,
          isBust: false,
          isBlackjack: false,
          status: 'stand'
        },
        playerHand: {
          cards: [dealCard(deck), dealCard(deck)],
          value: 20,
          isBust: false,
          isBlackjack: false,
          status: 'stand'
        }
      }

      render(<GameTable game={game} dealerHidden={false} />)
      expect(screen.getAllByText(/stand/i).length).toBeGreaterThan(0)
    })
  })
})
