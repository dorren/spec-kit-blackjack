import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import BettingPhase from '../../src/components/BettingPhase'

/**
 * BettingPhase Component Contract Tests
 * 
 * Bet placement UI with input, presets, validation.
 * 
 * Reference: specs/001-blackjack-game/contracts/react-contracts.md
 */

describe('BettingPhase Component', () => {
  describe('UI Layout', () => {
    it('renders bet input field', () => {
      const onBet = vi.fn()
      render(<BettingPhase bankroll={1000} onBet={onBet} />)
      expect(screen.getByRole('textbox')).toBeInTheDocument()
    })

    it('renders place bet button', () => {
      const onBet = vi.fn()
      render(<BettingPhase bankroll={1000} onBet={onBet} />)
      expect(screen.getByRole('button', { name: /place.*bet/i })).toBeInTheDocument()
    })

    it('renders bankroll display', () => {
      const onBet = vi.fn()
      render(<BettingPhase bankroll={1000} onBet={onBet} />)
      expect(screen.getByText(/1000|bankroll/i)).toBeInTheDocument()
    })

    it('renders preset bet buttons', () => {
      const onBet = vi.fn()
      render(<BettingPhase bankroll={1000} onBet={onBet} />)
      expect(screen.getByRole('button', { name: /25/ })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /50/ })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /100/ })).toBeInTheDocument()
    })
  })

  describe('Bet Placement', () => {
    it('calls onBet with input amount when button clicked', () => {
      const onBet = vi.fn()
      render(<BettingPhase bankroll={1000} onBet={onBet} />)

      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: '50' } })

      const button = screen.getByRole('button', { name: /place.*bet/i })
      fireEvent.click(button)

      expect(onBet).toHaveBeenCalledWith(50)
    })

    it('calls onBet with preset amount when preset clicked', () => {
      const onBet = vi.fn()
      render(<BettingPhase bankroll={1000} onBet={onBet} />)

      const preset50 = screen.getByRole('button', { name: /50/ })
      fireEvent.click(preset50)

      expect(onBet).toHaveBeenCalledWith(50)
    })

    it('sets input to preset amount when clicked', () => {
      const onBet = vi.fn()
      render(<BettingPhase bankroll={1000} onBet={onBet} />)

      const preset100 = screen.getByRole('button', { name: /100/ })
      fireEvent.click(preset100)

      const input = screen.getByRole('textbox')
      expect(input.value).toBe('100')
    })
  })

  describe('Validation', () => {
    it('disables place bet button if input is empty', () => {
      const onBet = vi.fn()
      render(<BettingPhase bankroll={1000} onBet={onBet} />)

      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: '' } })

      const button = screen.getByRole('button', { name: /place.*bet/i })
      expect(button).toBeDisabled()
    })

    it('disables button if bet is 0', () => {
      const onBet = vi.fn()
      render(<BettingPhase bankroll={1000} onBet={onBet} />)

      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: '0' } })

      const button = screen.getByRole('button', { name: /place.*bet/i })
      expect(button).toBeDisabled()
    })

    it('disables button if bet exceeds bankroll', () => {
      const onBet = vi.fn()
      render(<BettingPhase bankroll={100} onBet={onBet} />)

      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: '150' } })

      const button = screen.getByRole('button', { name: /place.*bet/i })
      expect(button).toBeDisabled()
    })

    it('disables button if bet is negative', () => {
      const onBet = vi.fn()
      render(<BettingPhase bankroll={1000} onBet={onBet} />)

      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: '-50' } })

      const button = screen.getByRole('button', { name: /place.*bet/i })
      expect(button).toBeDisabled()
    })

    it('displays error message for invalid bet', () => {
      const onBet = vi.fn()
      render(<BettingPhase bankroll={100} onBet={onBet} />)

      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: '200' } })

      expect(screen.getByText(/exceed|invalid|error/i)).toBeInTheDocument()
    })

    it('enables button when valid bet entered', () => {
      const onBet = vi.fn()
      render(<BettingPhase bankroll={1000} onBet={onBet} />)

      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: '50' } })

      const button = screen.getByRole('button', { name: /place.*bet/i })
      expect(button).not.toBeDisabled()
    })

    it('disables presets that exceed bankroll', () => {
      const onBet = vi.fn()
      render(<BettingPhase bankroll={25} onBet={onBet} />)

      const preset50 = screen.getByRole('button', { name: /50/ })
      const preset100 = screen.getByRole('button', { name: /100/ })

      expect(preset50).toBeDisabled()
      expect(preset100).toBeDisabled()
    })
  })
})
