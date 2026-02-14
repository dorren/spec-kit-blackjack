import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import GameResult from '../../src/components/GameResult'

/**
 * GameResult Component Contract Tests
 * 
 * Display game outcome, payout, and play again button.
 * 
 * Reference: specs/001-blackjack-game/contracts/react-contracts.md
 */

describe('GameResult Component', () => {
  describe('Result Display', () => {
    it('displays player win result', () => {
      const game = {
        result: 'playerWin',
        payout: 50,
        playerHand: { value: 20, isBlackjack: false },
        dealerHand: { value: 18 }
      }
      render(<GameResult game={game} onPlayAgain={() => {}} />)

      expect(screen.getByText(/win|won/i)).toBeInTheDocument()
    })

    it('displays dealer win result', () => {
      const game = {
        result: 'dealerWin',
        payout: -50,
        playerHand: { value: 18 },
        dealerHand: { value: 20 }
      }
      render(<GameResult game={game} onPlayAgain={() => {}} />)

      expect(screen.getByText(/lose|lost|dealer.*win/i)).toBeInTheDocument()
    })

    it('displays push/tie result', () => {
      const game = {
        result: 'push',
        payout: 0,
        playerHand: { value: 19 },
        dealerHand: { value: 19 }
      }
      render(<GameResult game={game} onPlayAgain={() => {}} />)

      expect(screen.getByText(/push|tie/i)).toBeInTheDocument()
    })

    it('displays player bust result', () => {
      const game = {
        result: 'playerBust',
        payout: -50,
        playerHand: { value: 25, isBust: true },
        dealerHand: { value: 18 }
      }
      render(<GameResult game={game} onPlayAgain={() => {}} />)

      expect(screen.getByText(/bust|busted/i)).toBeInTheDocument()
    })

    it('displays dealer bust result', () => {
      const game = {
        result: 'dealerBust',
        payout: 50,
        playerHand: { value: 20 },
        dealerHand: { value: 25, isBust: true }
      }
      render(<GameResult game={game} onPlayAgain={() => {}} />)

      expect(screen.getByText(/dealer.*bust/i)).toBeInTheDocument()
    })
  })

  describe('Payout Display', () => {
    it('displays positive payout for win', () => {
      const game = {
        result: 'playerWin',
        payout: 50,
        playerHand: { value: 20 },
        dealerHand: { value: 18 }
      }
      render(<GameResult game={game} onPlayAgain={() => {}} />)

      expect(screen.getByText(/\+50|50.*win/i)).toBeInTheDocument()
    })

    it('displays negative payout for loss', () => {
      const game = {
        result: 'playerBust',
        payout: -50,
        playerHand: { value: 25 },
        dealerHand: { value: 18 }
      }
      render(<GameResult game={game} onPlayAgain={() => {}} />)

      expect(screen.getByText(/-50|50.*loss/i)).toBeInTheDocument()
    })

    it('displays 0 payout for push', () => {
      const game = {
        result: 'push',
        payout: 0,
        playerHand: { value: 19 },
        dealerHand: { value: 19 }
      }
      render(<GameResult game={game} onPlayAgain={() => {}} />)

      expect(screen.getByText(/payout|0/i)).toBeInTheDocument()
    })

    it('displays blackjack bonus payout', () => {
      const game = {
        result: 'playerWin',
        payout: 75,
        playerHand: { value: 21, isBlackjack: true },
        dealerHand: { value: 18 }
      }
      render(<GameResult game={game} onPlayAgain={() => {}} />)

      expect(screen.getByText(/blackjack|75|1\.5/i)).toBeInTheDocument()
    })
  })

  describe('Play Again Button', () => {
    it('renders play again button', () => {
      const game = {
        result: 'playerWin',
        payout: 50,
        playerHand: { value: 20 },
        dealerHand: { value: 18 }
      }
      render(<GameResult game={game} onPlayAgain={() => {}} />)

      expect(screen.getByRole('button', { name: /play.*again|new.*hand|next/i })).toBeInTheDocument()
    })

    it('calls onPlayAgain when button clicked', () => {
      const onPlayAgain = vi.fn()
      const game = {
        result: 'playerWin',
        payout: 50,
        playerHand: { value: 20 },
        dealerHand: { value: 18 }
      }
      render(<GameResult game={game} onPlayAgain={onPlayAgain} />)

      const button = screen.getByRole('button', { name: /play.*again|new.*hand|next/i })
      fireEvent.click(button)

      expect(onPlayAgain).toHaveBeenCalled()
    })
  })

  describe('Hand Values Display', () => {
    it('displays final player and dealer values', () => {
      const game = {
        result: 'playerWin',
        payout: 50,
        playerHand: { value: 21 },
        dealerHand: { value: 19 }
      }
      render(<GameResult game={game} onPlayAgain={() => {}} />)

      expect(screen.getByText(/21|19/)).toBeInTheDocument()
    })

    it('shows blackjack indicator for player blackjack', () => {
      const game = {
        result: 'playerWin',
        payout: 75,
        playerHand: { value: 21, isBlackjack: true },
        dealerHand: { value: 18 }
      }
      render(<GameResult game={game} onPlayAgain={() => {}} />)

      expect(screen.getByText(/blackjack/i)).toBeInTheDocument()
    })
  })
})
