import { describe, it, expect } from 'vitest'
import { calculateHandValue, isBlackjack, isBust } from '../../src/services/handService'

/**
 * handService Contract Tests
 * 
 * Tests hand value calculation with Ace logic, blackjack detection, bust detection.
 * Ace optimization (1 vs 11), multiple Aces, edge cases.
 * 
 * Reference: specs/001-blackjack-game/contracts/service-contracts.md
 */

describe('handService', () => {
  describe('calculateHandValue(cards)', () => {
    it('returns 0 for empty hand', () => {
      expect(calculateHandValue([])).toBe(0)
    })

    it('calculates simple numeric hands (5 + 7 = 12)', () => {
      const hand = [{ value: 5 }, { value: 7 }]
      expect(calculateHandValue(hand)).toBe(12)
    })

    it('calculates two-card total (10 + 10 = 20)', () => {
      const hand = [{ value: 10 }, { value: 10 }]
      expect(calculateHandValue(hand)).toBe(20)
    })

    it('converts Ace to 11 for blackjack (Ace + King = 21)', () => {
      const hand = [{ rank: 'Ace', value: 1 }, { value: 10 }]
      expect(calculateHandValue(hand)).toBe(21)
    })

    it('keeps Ace as 1 when necessary (Ace + 9 + 5 = 15)', () => {
      const hand = [{ rank: 'Ace', value: 1 }, { value: 9 }, { value: 5 }]
      expect(calculateHandValue(hand)).toBe(15)
    })

    it('handles multiple Aces (Ace + Ace + 9 = 21)', () => {
      const hand = [
        { rank: 'Ace', value: 1 },
        { rank: 'Ace', value: 1 },
        { value: 9 }
      ]
      expect(calculateHandValue(hand)).toBe(21)
    })

    it('handles three Aces plus 8 (A + A + A + 8 = 21)', () => {
      const hand = [
        { rank: 'Ace', value: 1 },
        { rank: 'Ace', value: 1 },
        { rank: 'Ace', value: 1 },
        { value: 8 }
      ]
      expect(calculateHandValue(hand)).toBe(21)
    })

    it('busts with Aces if needed (Ace + Queen + 9 = 20)', () => {
      const hand = [{ rank: 'Ace', value: 1 }, { value: 10 }, { value: 9 }]
      expect(calculateHandValue(hand)).toBe(20)
    })

    it('handles bust with Aces (Ace + King + King = 21)', () => {
      const hand = [{ rank: 'Ace', value: 1 }, { value: 10 }, { value: 10 }]
      expect(calculateHandValue(hand)).toBe(21)
    })

    it('shows bust when no Ace conversion helps (King + Queen + 5 = 25)', () => {
      const hand = [{ value: 10 }, { value: 10 }, { value: 5 }]
      expect(calculateHandValue(hand)).toBe(25)
    })

    it('single Ace returns 11', () => {
      const hand = [{ rank: 'Ace', value: 1 }]
      expect(calculateHandValue(hand)).toBe(11)
    })

    it('two Aces with no other cards = 12 (one as 11, one as 1)', () => {
      const hand = [
        { rank: 'Ace', value: 1 },
        { rank: 'Ace', value: 1 }
      ]
      expect(calculateHandValue(hand)).toBe(12)
    })

    it('six cards summing to 21 without busting', () => {
      const hand = [
        { value: 3 },
        { value: 3 },
        { value: 3 },
        { value: 4 },
        { value: 4 },
        { value: 4 }
      ]
      expect(calculateHandValue(hand)).toBe(21)
    })

    it('face cards count as 10 (Jack + Queen + 5 = 25)', () => {
      const hand = [{ value: 10 }, { value: 10 }, { value: 5 }]
      expect(calculateHandValue(hand)).toBe(25)
    })

    it('Ace optimally converts for any number (A + A + A + A + 7 = 21)', () => {
      const hand = [
        { rank: 'Ace', value: 1 },
        { rank: 'Ace', value: 1 },
        { rank: 'Ace', value: 1 },
        { rank: 'Ace', value: 1 },
        { value: 7 }
      ]
      expect(calculateHandValue(hand)).toBe(21)
    })
  })

  describe('isBlackjack(cards)', () => {
    it('returns true for Ace + King (21 with 2 cards)', () => {
      const hand = [{ rank: 'Ace', value: 1 }, { value: 10 }]
      expect(isBlackjack(hand)).toBe(true)
    })

    it('returns true for King + Ace (order doesn\'t matter)', () => {
      const hand = [{ value: 10 }, { rank: 'Ace', value: 1 }]
      expect(isBlackjack(hand)).toBe(true)
    })

    it('returns true for Ace + Queen (21 with 2 cards)', () => {
      const hand = [{ rank: 'Ace', value: 1 }, { value: 10 }]
      expect(isBlackjack(hand)).toBe(true)
    })

    it('returns true for Ace + Jack (21 with 2 cards)', () => {
      const hand = [{ rank: 'Ace', value: 1 }, { value: 10 }]
      expect(isBlackjack(hand)).toBe(true)
    })

    it('returns true for Ace + 10 (21 with 2 cards)', () => {
      const hand = [{ rank: 'Ace', value: 1 }, { value: 10 }]
      expect(isBlackjack(hand)).toBe(true)
    })

    it('returns false for 21 with 3 cards (7 + 7 + 7)', () => {
      const hand = [{ value: 7 }, { value: 7 }, { value: 7 }]
      expect(isBlackjack(hand)).toBe(false)
    })

    it('returns false for 21 with 3+ cards (Ace + 5 + 5)', () => {
      const hand = [
        { rank: 'Ace', value: 1 },
        { value: 5 },
        { value: 5 }
      ]
      expect(isBlackjack(hand)).toBe(false)
    })

    it('returns false for 20 with 2 cards (King + 10)', () => {
      const hand = [{ value: 10 }, { value: 10 }]
      expect(isBlackjack(hand)).toBe(false)
    })

    it('returns false for non-21 hands (10 + 9)', () => {
      const hand = [{ value: 10 }, { value: 9 }]
      expect(isBlackjack(hand)).toBe(false)
    })

    it('returns false for empty hand', () => {
      expect(isBlackjack([])).toBe(false)
    })

    it('returns false for single card Ace', () => {
      const hand = [{ rank: 'Ace', value: 1 }]
      expect(isBlackjack(hand)).toBe(false)
    })
  })

  describe('isBust(cards)', () => {
    it('returns true for hand > 21 (10 + 10 + 5 = 25)', () => {
      const hand = [{ value: 10 }, { value: 10 }, { value: 5 }]
      expect(isBust(hand)).toBe(true)
    })

    it('returns true for hand = 22', () => {
      const hand = [{ value: 10 }, { value: 10 }, { value: 2 }]
      expect(isBust(hand)).toBe(true)
    })

    it('returns true for high bust (King + King + King = 30)', () => {
      const hand = [{ value: 10 }, { value: 10 }, { value: 10 }]
      expect(isBust(hand)).toBe(true)
    })

    it('returns false for hand = 21', () => {
      const hand = [{ value: 10 }, { value: 10 }, { value: 1 }]
      expect(isBust(hand)).toBe(false)
    })

    it('returns false for hand = 20 (10 + 10)', () => {
      const hand = [{ value: 10 }, { value: 10 }]
      expect(isBust(hand)).toBe(false)
    })

    it('returns false for hand < 21 (5 + 7 + 9 = 21)', () => {
      const hand = [{ value: 5 }, { value: 7 }, { value: 9 }]
      expect(isBust(hand)).toBe(false)
    })

    it('returns false for hand = 1 (single Ace)', () => {
      const hand = [{ rank: 'Ace', value: 1 }]
      expect(isBust(hand)).toBe(false)
    })

    it('returns false for empty hand', () => {
      expect(isBust([])).toBe(false)
    })

    it('returns false for low hand (2 + 3 + 4 = 9)', () => {
      const hand = [{ value: 2 }, { value: 3 }, { value: 4 }]
      expect(isBust(hand)).toBe(false)
    })
  })
})
