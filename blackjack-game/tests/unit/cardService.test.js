import { describe, it, expect } from 'vitest'
import { createCard, createDeck } from '../../src/services/cardService'

/**
 * cardService Contract Tests
 * 
 * Tests define the expected behavior of card creation and deck initialization.
 * These tests are written first (Red phase) before implementation (Green phase).
 * 
 * Reference: specs/001-blackjack-game/contracts/service-contracts.md
 */

describe('cardService', () => {
  describe('createCard()', () => {
    it('creates card with correct suit', () => {
      const card = createCard('Hearts', 'Ace')
      expect(card.suit).toBe('Hearts')
    })

    it('creates card with correct rank', () => {
      const card = createCard('Clubs', 'King')
      expect(card.rank).toBe('King')
    })

    it('assigns correct value for Ace (1)', () => {
      const card = createCard('Hearts', 'Ace')
      expect(card.value).toBe(1)
    })

    it('assigns correct values for number cards (2-9)', () => {
      const card5 = createCard('Diamonds', '5')
      const card9 = createCard('Spades', '9')
      
      expect(card5.value).toBe(5)
      expect(card9.value).toBe(9)
    })

    it('assigns value 10 for face cards (10, J, Q, K)', () => {
      const card10 = createCard('Hearts', '10')
      const cardJ = createCard('Diamonds', 'Jack')
      const cardQ = createCard('Clubs', 'Queen')
      const cardK = createCard('Spades', 'King')
      
      expect(card10.value).toBe(10)
      expect(cardJ.value).toBe(10)
      expect(cardQ.value).toBe(10)
      expect(cardK.value).toBe(10)
    })

    it('generates unique ID in format [Suit[0]]-[Rank]', () => {
      const cardHA = createCard('Hearts', 'Ace')
      const cardCK = createCard('Clubs', 'King')
      const cardD5 = createCard('Diamonds', '5')
      
      expect(cardHA.id).toBe('H-A')
      expect(cardCK.id).toBe('C-K')
      expect(cardD5.id).toBe('D-5')
    })

    it('returns object with suit, rank, value, id properties', () => {
      const card = createCard('Hearts', 'Ace')
      
      expect(card).toHaveProperty('suit')
      expect(card).toHaveProperty('rank')
      expect(card).toHaveProperty('value')
      expect(card).toHaveProperty('id')
    })

    it('creates valid card for each suit and rank combination', () => {
      const suits = ['Hearts', 'Diamonds', 'Clubs', 'Spades']
      const ranks = ['Ace', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Jack', 'Queen', 'King']
      
      suits.forEach((suit) => {
        ranks.forEach((rank) => {
          const card = createCard(suit, rank)
          expect(card.suit).toBe(suit)
          expect(card.rank).toBe(rank)
          expect(card.id).toBeTruthy()
          expect(card.value).toBeGreaterThanOrEqual(1)
          expect(card.value).toBeLessThanOrEqual(10)
        })
      })
    })
  })

  describe('createDeck()', () => {
    it('creates deck with exactly 52 cards', () => {
      const deck = createDeck()
      expect(deck.cards.length).toBe(52)
    })

    it('creates one of each suit-rank combination (no duplicates)', () => {
      const deck = createDeck()
      const ids = deck.cards.map((card) => card.id)
      const uniqueIds = new Set(ids)
      
      // All IDs should be unique
      expect(uniqueIds.size).toBe(52)
      // No duplicate IDs
      expect(ids.length).toBe(52)
    })

    it('contains all four suits (Hearts, Diamonds, Clubs, Spades)', () => {
      const deck = createDeck()
      const suits = new Set(deck.cards.map((card) => card.suit))
      
      expect(suits.has('Hearts')).toBe(true)
      expect(suits.has('Diamonds')).toBe(true)
      expect(suits.has('Clubs')).toBe(true)
      expect(suits.has('Spades')).toBe(true)
    })

    it('contains one of each rank (Ace, 2-10, J, Q, K)', () => {
      const deck = createDeck()
      const ranks = new Set(deck.cards.map((card) => card.rank))
      
      const expectedRanks = ['Ace', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Jack', 'Queen', 'King']
      expectedRanks.forEach((rank) => {
        expect(ranks.has(rank)).toBe(true)
      })
    })

    it('sets initialSize to 52', () => {
      const deck = createDeck()
      expect(deck.initialSize).toBe(52)
    })

    it('sets reshuffleThreshold to 13 (25% of 52)', () => {
      const deck = createDeck()
      expect(deck.reshuffleThreshold).toBe(13)
    })

    it('returns valid Deck object with cards, initialSize, reshuffleThreshold', () => {
      const deck = createDeck()
      
      expect(deck).toHaveProperty('cards')
      expect(deck).toHaveProperty('initialSize')
      expect(deck).toHaveProperty('reshuffleThreshold')
      expect(Array.isArray(deck.cards)).toBe(true)
    })

    it('creates fresh deck each time (independent instances)', () => {
      const deck1 = createDeck()
      const deck2 = createDeck()
      
      // Should be different object instances
      expect(deck1).not.toBe(deck2)
      expect(deck1.cards).not.toBe(deck2.cards)
      // But with same content
      expect(deck1.cards.length).toBe(deck2.cards.length)
    })
  })
})
