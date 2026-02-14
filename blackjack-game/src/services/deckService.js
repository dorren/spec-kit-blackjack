/**
 * deckService.js
 * 
 * Manages deck operations: shuffle, deal, reshuffle checking.
 * Uses Fisher-Yates shuffle for unbiased randomization.
 * 
 * Reference: specs/001-blackjack-game/contracts/service-contracts.md
 */

import { createDeck } from './cardService'

/**
 * Shuffles deck in-place using Fisher-Yates algorithm.
 * Guarantees uniform random distribution.
 * 
 * @param {Object} deck - Deck object with cards array
 * @returns {Object} Same deck object (shuffled in-place)
 */
export function shuffle(deck) {
  const cards = deck.cards

  // Fisher-Yates shuffle
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[cards[i], cards[j]] = [cards[j], cards[i]]
  }

  return deck
}

/**
 * Removes and returns the top card from deck.
 * Throws if deck is empty.
 * 
 * @param {Object} deck - Deck object with cards array
 * @returns {Object} Card object removed from top of deck
 * @throws {Error} If deck is empty
 */
export function dealCard(deck) {
  if (deck.cards.length === 0) {
    throw new Error('Cannot deal from empty deck')
  }

  return deck.cards.shift()
}

/**
 * Checks if deck needs reshuffling (reached 25% threshold).
 * Threshold is deck.reshuffleThreshold (default 13 for 52-card deck).
 * 
 * @param {Object} deck - Deck object with cards array and reshuffleThreshold
 * @returns {boolean} true if remaining cards <= threshold, false otherwise
 */
export function needsReshuffle(deck) {
  return deck.cards.length <= deck.reshuffleThreshold
}

/**
 * Creates a fresh deck (convenience for reshuffle scenarios).
 * Import createDeck from cardService if you need this elsewhere.
 * 
 * @returns {Object} New 52-card deck
 */
export function createFreshDeck() {
  return createDeck()
}
