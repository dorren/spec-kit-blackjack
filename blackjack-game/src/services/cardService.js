/**
 * cardService.js
 * 
 * Core functionality for creating cards and initializing decks.
 * Implements the cardService contract as defined in contracts/service-contracts.md
 * 
 * Reference: specs/001-blackjack-game/contracts/service-contracts.md
 */

/**
 * Creates a single card object.
 * 
 * @param {string} suit - Card suit: 'Hearts', 'Diamonds', 'Clubs', 'Spades'
 * @param {string} rank - Card rank: 'Ace', '2'-'10', 'Jack', 'Queen', 'King'
 * @returns {Object} Card object with suit, rank, value, id properties
 * 
 * Card value rules:
 * - Ace: value = 1 (can be treated as 11 by hand evaluation logic)
 * - Face cards (J, Q, K): value = 10
 * - Number cards (2-10): value = numeric rank
 * 
 * Card ID format: [Suit[0]]-[Rank abbrev] (e.g., 'H-A', 'D-K', 'S-5')
 */
export function createCard(suit, rank) {
  // Determine card value based on rank
  let value
  
  if (rank === 'Ace') {
    value = 1
  } else if (rank === 'Jack' || rank === 'Queen' || rank === 'King') {
    value = 10
  } else if (rank === '10') {
    value = 10
  } else {
    // Number cards 2-9
    value = parseInt(rank, 10)
  }
  
  // Generate unique card ID with abbreviated rank
  const suitInitial = suit[0].toUpperCase()
  
  let rankAbbrev
  if (rank === 'Ace') {
    rankAbbrev = 'A'
  } else if (rank === 'Jack') {
    rankAbbrev = 'J'
  } else if (rank === 'Queen') {
    rankAbbrev = 'Q'
  } else if (rank === 'King') {
    rankAbbrev = 'K'
  } else {
    rankAbbrev = rank
  }
  
  const cardId = `${suitInitial}-${rankAbbrev}`
  
  return {
    suit,
    rank,
    value,
    id: cardId
  }
}

/**
 * Creates a standard 52-card deck.
 * 
 * @returns {Object} Deck object with:
 *   - cards: Array of 52 card objects
 *   - initialSize: 52 (for tracking reshuffle threshold)
 *   - reshuffleThreshold: 13 (25% of deck, triggers reshuffle when cards < this)
 * 
 * Deck composition: 4 suits × 13 ranks
 * Suits: Hearts, Diamonds, Clubs, Spades
 * Ranks: Ace, 2, 3, 4, 5, 6, 7, 8, 9, 10, Jack, Queen, King
 */
export function createDeck() {
  const suits = ['Hearts', 'Diamonds', 'Clubs', 'Spades']
  const ranks = ['Ace', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Jack', 'Queen', 'King']
  
  const cards = []
  
  // Generate all 52 cards (4 suits × 13 ranks)
  for (const suit of suits) {
    for (const rank of ranks) {
      cards.push(createCard(suit, rank))
    }
  }
  
  return {
    cards,
    initialSize: 52,
    reshuffleThreshold: 13 // 25% of 52
  }
}
