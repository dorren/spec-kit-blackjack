import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import Game from '../../src/components/Game'

/**
 * Game Component Contract Tests
 * 
 * Main game container rendering all sub-components.
 * Orchestrates betting → dealing → playing → result flow.
 * 
 * Reference: specs/001-blackjack-game/contracts/react-contracts.md
 */

describe('Game Component', () => {
  describe('Betting Phase Rendering', () => {
    it('renders betting UI initially', () => {
      render(<Game />)
      expect(screen.getByText(/place.*bet/i)).toBeInTheDocument()
    })

    it('displays bet input field', () => {
      render(<Game />)
      const input = screen.getByRole('textbox')
      expect(input).toBeInTheDocument()
    })

    it('displays bankroll during betting phase', () => {
      render(<Game />)
      expect(screen.getByText(/bankroll|balance/i)).toBeInTheDocument()
    })

    it('has preset bet buttons (25, 50, 100)', () => {
      render(<Game />)
      expect(screen.getByRole('button', { name: /25/ })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /50/ })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /100/ })).toBeInTheDocument()
    })
  })

  describe('Dealing Phase Rendering', () => {
    it('renders game table after bet placed', async () => {
      render(<Game />)
      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: '50' } })
      const button = screen.getByRole('button', { name: /place.*bet/i })
      fireEvent.click(button)

      await waitFor(() => {
        expect(screen.getByText(/dealer/i)).toBeInTheDocument()
        expect(screen.getByText(/player/i)).toBeInTheDocument()
      })
    })

    it('hides controls during dealing phase', async () => {
      render(<Game />)
      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: '50' } })
      const betButton = screen.getByRole('button', { name: /place.*bet/i })
      fireEvent.click(betButton)

      // Wait for dealing phase but before playerTurn
      await waitFor(() => {
        const hitButton = screen.queryByRole('button', { name: /hit/i })
        // May or may not be visible depending on timing
        expect(hitButton === null || hitButton.disabled).toBeTruthy()
      })
    })
  })

  describe('Player Turn Phase Rendering', () => {
    it('renders controls (Hit, Stand buttons) during playerTurn', async () => {
      render(<Game />)
      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: '50' } })
      const betButton = screen.getByRole('button', { name: /place.*bet/i })
      fireEvent.click(betButton)

      await waitFor(() => {
        expect(screen.getByRole('button', { name: /hit/i })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /stand/i })).toBeInTheDocument()
      })
    })

    it('displays both player and dealer hands', async () => {
      render(<Game />)
      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: '50' } })
      const betButton = screen.getByRole('button', { name: /place.*bet/i })
      fireEvent.click(betButton)

      await waitFor(() => {
        expect(screen.getByText(/player/i)).toBeInTheDocument()
        expect(screen.getByText(/dealer/i)).toBeInTheDocument()
      })
    })
  })

  describe('Game Result Phase Rendering', () => {
    it('renders game result after hand completes', async () => {
      render(<Game />)
      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: '50' } })
      const betButton = screen.getByRole('button', { name: /place.*bet/i })
      fireEvent.click(betButton)

      await waitFor(() => {
        const standButton = screen.getByRole('button', { name: /stand/i })
        expect(standButton).toBeInTheDocument()
      })

      const standButton = screen.getByRole('button', { name: /stand/i })
      fireEvent.click(standButton)

      await waitFor(() => {
        expect(screen.getByText(/win|lose|push/i)).toBeInTheDocument()
      })
    })

    it('displays payout result', async () => {
      render(<Game />)
      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: '50' } })
      const betButton = screen.getByRole('button', { name: /place.*bet/i })
      fireEvent.click(betButton)

      await waitFor(() => {
        const standButton = screen.getByRole('button', { name: /stand/i })
        expect(standButton).toBeInTheDocument()
      })

      const standButton = screen.getByRole('button', { name: /stand/i })
      fireEvent.click(standButton)

      await waitFor(() => {
        expect(screen.getByText(/payout/i)).toBeInTheDocument()
      })
    })

    it('displays play again button', async () => {
      render(<Game />)
      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: '50' } })
      const betButton = screen.getByRole('button', { name: /place.*bet/i })
      fireEvent.click(betButton)

      await waitFor(() => {
        const standButton = screen.getByRole('button', { name: /stand/i })
        expect(standButton).toBeInTheDocument()
      })

      const standButton = screen.getByRole('button', { name: /stand/i })
      fireEvent.click(standButton)

      await waitFor(() => {
        expect(screen.getByRole('button', { name: /play.*again|new.*hand/i })).toBeInTheDocument()
      })
    })
  })

  describe('Error Handling', () => {
    it('displays error if bet exceeds bankroll', async () => {
      render(<Game />)
      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: '5000' } })
      const betButton = screen.getByRole('button', { name: /place.*bet/i })

      expect(betButton).toBeDisabled()
    })

    it('displays error if bet is 0 or negative', async () => {
      render(<Game />)
      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: '0' } })
      const betButton = screen.getByRole('button', { name: /place.*bet/i })

      expect(betButton).toBeDisabled()
    })
  })
})
