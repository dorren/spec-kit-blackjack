/**
 * utils/validators.js
 * 
 * Input validation helpers for game logic.
 * Used to ensure data integrity before service calls.
 * 
 * Reference: specs/001-blackjack-game/contracts/service-contracts.md
 */

import { DECK_CONFIG, GAME_RULES, GAME_PHASES } from './constants'

/**
 * Validates card suit and rank.
 * 
 * @param {string} suit - Card suit
 * @param {string} rank - Card rank
 * @returns {boolean} true if valid suit/rank combination
 */
export function isValidCard(suit, rank) {
  return DECK_CONFIG.SUITS.includes(suit) && DECK_CONFIG.RANKS.includes(rank)
}

/**
 * Validates hand value (0-31).
 * 
 * @param {number} value - Hand value
 * @returns {boolean} true if valid hand value
 */
export function isValidHandValue(value) {
  return typeof value === 'number' && value >= 0 && value <= 31
}

/**
 * Validates bet amount (positive integer).
 * 
 * @param {number} bet - Bet amount
 * @param {number} bankroll - Current bankroll
 * @returns {boolean} true if bet is positive and <= bankroll
 */
export function isValidBet(bet, bankroll) {
  return Number.isInteger(bet) && bet > 0 && bet <= bankroll
}

/**
 * Validates result type.
 * 
 * @param {string} result - Result from determineWinner
 * @returns {boolean} true if valid result type
 */
export function isValidResult(result) {
  const validResults = ['playerBust', 'dealerBust', 'playerWin', 'dealerWin', 'push']
  return validResults.includes(result)
}

/**
 * Validates game phase.
 * 
 * @param {string} phase - Game phase
 * @returns {boolean} true if valid game phase
 */
export function isValidPhase(phase) {
  return Object.values(GAME_PHASES).includes(phase)
}

/**
 * Validates card array (non-empty, all cards valid).
 * 
 * @param {Array} cards - Array of Card objects
 * @returns {boolean} true if valid card array
 */
export function isValidCardArray(cards) {
  return (
    Array.isArray(cards) &&
    cards.length > 0 &&
    cards.every(
      (card) =>
        card &&
        typeof card === 'object' &&
        typeof card.suit === 'string' &&
        typeof card.rank === 'string' &&
        typeof card.value === 'number'
    )
  )
}

/**
 * Validates deck object.
 * 
 * @param {Object} deck - Deck object
 * @returns {boolean} true if has required properties
 */
export function isValidDeck(deck) {
  return (
    deck &&
    typeof deck === 'object' &&
    Array.isArray(deck.cards) &&
    typeof deck.initialSize === 'number' &&
    typeof deck.reshuffleThreshold === 'number' &&
    deck.cards.length > 0
  )
}

/**
 * Validates session data.
 * 
 * @param {Object} session - Session object
 * @returns {boolean} true if has required properties
 */
export function isValidSession(session) {
  return (
    session &&
    typeof session === 'object' &&
    typeof session.bankroll === 'number' &&
    session.bankroll >= 0
  )
}
