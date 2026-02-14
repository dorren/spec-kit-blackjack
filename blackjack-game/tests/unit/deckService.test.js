import { describe, it, expect } from 'vitest'
import { shuffle, dealCard, needsReshuffle } from '../../src/services/deckService'
import { createDeck } from '../../src/services/cardService'

/**
 * deckService Contract Tests
 * 
 * Tests define deck operations: shuffle, deal, reshuffle checking.
 * All card states maintained, randomness verified, threshold logic.
 * 
 * Reference: specs/001-blackjack-game/contracts/service-contracts.md
 */

describe('deckService', () => {
  describe('shuffle(deck)', () => {
    it('maintains all 52 cards after shuffle', () => {
      const deck = createDeck()
      const beforeIds = new Set(deck.cards.map((c) => c.id))
      shuffle(deck)
      const afterIds = new Set(deck.cards.map((c) => c.id))
      expect(afterIds).toEqual(beforeIds)
    })

    it('maintains deck.cards length as 52', () => {
      const deck = createDeck()
      shuffle(deck)
      expect(deck.cards.length).toBe(52)
    })

    it('returns the shuffled deck (same object reference)', () => {
      const deck = createDeck()
      const result = shuffle(deck)
      expect(result).toBe(deck)
    })

    it('produces different order on shuffle (high probability)', () => {
      const deck1 = createDeck()
      const deck2 = createDeck()
      shuffle(deck1)
      shuffle(deck2)
      const order1 = deck1.cards
        .slice(0, 5)
        .map((c) => c.id)
        .join('-')
      const order2 = deck2.cards
        .slice(0, 5)
        .map((c) => c.id)
        .join('-')
      // Very high probability they're different (1 in billions chance of match)
      expect(order1).not.toBe(order2)
    })

    it('can shuffle multiple times maintaining card integrity', () => {
      const deck = createDeck()
      const originalIds = new Set(deck.cards.map((c) => c.id))
      
      shuffle(deck)
      shuffle(deck)
      shuffle(deck)
      
      const finalIds = new Set(deck.cards.map((c) => c.id))
      expect(finalIds).toEqual(originalIds)
      expect(deck.cards.length).toBe(52)
    })
  })

  describe('dealCard(deck)', () => {
    it('removes and returns top card from deck', () => {
      const deck = createDeck()
      shuffle(deck)
      const beforeCount = deck.cards.length
      const card = dealCard(deck)
      
      expect(deck.cards.length).toBe(beforeCount - 1)
      expect(card).toBeDefined()
      expect(card.suit).toBeDefined()
      expect(card.rank).toBeDefined()
      expect(card.value).toBeDefined()
      expect(card.id).toBeDefined()
    })

    it('deals from top of deck (first card)', () => {
      const deck = createDeck()
      shuffle(deck)
      const topCard = deck.cards[0]
      const dealtCard = dealCard(deck)
      
      expect(dealtCard.id).toBe(topCard.id)
    })

    it('decreases deck size by 1 for each card dealt', () => {
      const deck = createDeck()
      shuffle(deck)
      
      for (let i = 0; i < 5; i++) {
        const before = deck.cards.length
        dealCard(deck)
        expect(deck.cards.length).toBe(before - 1)
      }
    })

    it('throws error if deck is empty', () => {
      const deck = createDeck()
      deck.cards = []
      
      expect(() => dealCard(deck)).toThrow()
    })

    it('maintains all cards that remain in deck', () => {
      const deck = createDeck()
      shuffle(deck)
      const beforeIds = new Set(deck.cards.map((c) => c.id))
      
      dealCard(deck)
      dealCard(deck)
      
      const remainingIds = new Set(deck.cards.map((c) => c.id))
      const difference = [...beforeIds].filter((id) => !remainingIds.has(id))
      
      expect(difference.length).toBe(2) // Exactly 2 cards removed
    })

    it('deals all 52 cards sequentially until empty', () => {
      const deck = createDeck()
      shuffle(deck)
      const dealtCards = []
      
      while (deck.cards.length > 0) {
        dealtCards.push(dealCard(deck))
      }
      
      expect(dealtCards.length).toBe(52)
      
      // All unique
      const dealtIds = new Set(dealtCards.map((c) => c.id))
      expect(dealtIds.size).toBe(52)
    })
  })

  describe('needsReshuffle(deck)', () => {
    it('returns false for full deck (52 cards)', () => {
      const deck = createDeck()
      expect(needsReshuffle(deck)).toBe(false)
    })

    it('returns true when cards exactly at threshold (13)', () => {
      const deck = createDeck()
      deck.cards = deck.cards.slice(0, 13)
      expect(needsReshuffle(deck)).toBe(true)
    })

    it('returns true when cards below threshold', () => {
      const deck = createDeck()
      deck.cards = deck.cards.slice(0, 12)
      expect(needsReshuffle(deck)).toBe(true)
    })

    it('returns false when cards above threshold (14)', () => {
      const deck = createDeck()
      deck.cards = deck.cards.slice(0, 14)
      expect(needsReshuffle(deck)).toBe(false)
    })

    it('returns false when many cards remain (40+)', () => {
      const deck = createDeck()
      deck.cards = deck.cards.slice(0, 40)
      expect(needsReshuffle(deck)).toBe(false)
    })

    it('returns true for empty deck', () => {
      const deck = createDeck()
      deck.cards = []
      expect(needsReshuffle(deck)).toBe(true)
    })

    it('threshold is exactly 25% of initialSize (52)', () => {
      const deck = createDeck()
      // 25% of 52 = 13
      expect(deck.reshuffleThreshold).toBe(13)
      deck.cards = deck.cards.slice(0, deck.reshuffleThreshold)
      expect(needsReshuffle(deck)).toBe(true)
    })
  })
})
