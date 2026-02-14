import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Controls from '../../src/components/Controls'

/**
 * Controls Component Contract Tests
 * 
 * Hit and Stand buttons for player actions.
 * 
 * Reference: specs/001-blackjack-game/contracts/react-contracts.md
 */

describe('Controls Component', () => {
  describe('Button Rendering', () => {
    it('renders Hit button', () => {
      const onHit = vi.fn()
      const onStand = vi.fn()
      render(<Controls onHit={onHit} onStand={onStand} disabled={false} />)

      expect(screen.getByRole('button', { name: /hit/i })).toBeInTheDocument()
    })

    it('renders Stand button', () => {
      const onHit = vi.fn()
      const onStand = vi.fn()
      render(<Controls onHit={onHit} onStand={onStand} disabled={false} />)

      expect(screen.getByRole('button', { name: /stand/i })).toBeInTheDocument()
    })
  })

  describe('Hit Action', () => {
    it('calls onHit when Hit button clicked', () => {
      const onHit = vi.fn()
      const onStand = vi.fn()
      render(<Controls onHit={onHit} onStand={onStand} disabled={false} />)

      const hitButton = screen.getByRole('button', { name: /hit/i })
      fireEvent.click(hitButton)

      expect(onHit).toHaveBeenCalled()
    })

    it('calls onHit exactly once per click', () => {
      const onHit = vi.fn()
      const onStand = vi.fn()
      render(<Controls onHit={onHit} onStand={onStand} disabled={false} />)

      const hitButton = screen.getByRole('button', { name: /hit/i })
      fireEvent.click(hitButton)
      fireEvent.click(hitButton)

      expect(onHit).toHaveBeenCalledTimes(2)
    })
  })

  describe('Stand Action', () => {
    it('calls onStand when Stand button clicked', () => {
      const onHit = vi.fn()
      const onStand = vi.fn()
      render(<Controls onHit={onHit} onStand={onStand} disabled={false} />)

      const standButton = screen.getByRole('button', { name: /stand/i })
      fireEvent.click(standButton)

      expect(onStand).toHaveBeenCalled()
    })

    it('calls onStand exactly once per click', () => {
      const onHit = vi.fn()
      const onStand = vi.fn()
      render(<Controls onHit={onHit} onStand={onStand} disabled={false} />)

      const standButton = screen.getByRole('button', { name: /stand/i })
      fireEvent.click(standButton)
      fireEvent.click(standButton)

      expect(onStand).toHaveBeenCalledTimes(2)
    })
  })

  describe('Disabled State', () => {
    it('disables both buttons when disabled prop is true', () => {
      const onHit = vi.fn()
      const onStand = vi.fn()
      render(<Controls onHit={onHit} onStand={onStand} disabled={true} />)

      const hitButton = screen.getByRole('button', { name: /hit/i })
      const standButton = screen.getByRole('button', { name: /stand/i })

      expect(hitButton).toBeDisabled()
      expect(standButton).toBeDisabled()
    })

    it('does not call actions when disabled', () => {
      const onHit = vi.fn()
      const onStand = vi.fn()
      render(<Controls onHit={onHit} onStand={onStand} disabled={true} />)

      const hitButton = screen.getByRole('button', { name: /hit/i })
      const standButton = screen.getByRole('button', { name: /stand/i })

      fireEvent.click(hitButton)
      fireEvent.click(standButton)

      expect(onHit).not.toHaveBeenCalled()
      expect(onStand).not.toHaveBeenCalled()
    })

    it('enables buttons when disabled prop is false', () => {
      const onHit = vi.fn()
      const onStand = vi.fn()
      render(<Controls onHit={onHit} onStand={onStand} disabled={false} />)

      const hitButton = screen.getByRole('button', { name: /hit/i })
      const standButton = screen.getByRole('button', { name: /stand/i })

      expect(hitButton).not.toBeDisabled()
      expect(standButton).not.toBeDisabled()
    })
  })

  describe('Independent Actions', () => {
    it('does not call onStand when Hit clicked', () => {
      const onHit = vi.fn()
      const onStand = vi.fn()
      render(<Controls onHit={onHit} onStand={onStand} disabled={false} />)

      const hitButton = screen.getByRole('button', { name: /hit/i })
      fireEvent.click(hitButton)

      expect(onHit).toHaveBeenCalled()
      expect(onStand).not.toHaveBeenCalled()
    })

    it('does not call onHit when Stand clicked', () => {
      const onHit = vi.fn()
      const onStand = vi.fn()
      render(<Controls onHit={onHit} onStand={onStand} disabled={false} />)

      const standButton = screen.getByRole('button', { name: /stand/i })
      fireEvent.click(standButton)

      expect(onStand).toHaveBeenCalled()
      expect(onHit).not.toHaveBeenCalled()
    })
  })
})
