/**
 * handService.js
 * 
 * Calculates hand values with Ace optimization, detects blackjack/bust.
 * Ace logic: starts as 1, converted to 11 if it doesn't bust the hand.
 * 
 * Reference: specs/001-blackjack-game/contracts/service-contracts.md
 */

/**
 * Calculates total hand value, optimizing Ace values (1 vs 11).
 * 
 * @param {Array<Object>} cards - Array of Card objects
 * @returns {number} Hand value (0-31), optimized for closest to 21 without bust if possible
 * 
 * Ace logic:
 * - Each Ace starts as value 1
 * - If sum + 10 (converting one Ace from 1 to 11) <= 21, do it
 * - Only one Ace can be 11 (rest must be 1 to avoid going over 21)
 */
export function calculateHandValue(cards) {
  if (cards.length === 0) {
    return 0
  }

  let sum = 0
  let aceCount = 0

  // Count all cards and Aces
  for (const card of cards) {
    sum += card.value
    if (card.rank === 'Ace') {
      aceCount++
    }
  }

  // Try to convert one Ace from 1 to 11 (adds 10 to sum)
  // Only if it doesn't bust the hand
  if (aceCount > 0 && sum + 10 <= 21) {
    sum += 10
  }

  return sum
}

/**
 * Detects if hand is blackjack (21 with exactly 2 cards).
 * 
 * @param {Array<Object>} cards - Array of Card objects
 * @returns {boolean} true if exactly 2 cards totaling 21, false otherwise
 */
export function isBlackjack(cards) {
  if (cards.length !== 2) {
    return false
  }

  return calculateHandValue(cards) === 21
}

/**
 * Detects if hand exceeds 21 (bust).
 * 
 * @param {Array<Object>} cards - Array of Card objects
 * @returns {boolean} true if hand value > 21, false otherwise
 */
export function isBust(cards) {
  return calculateHandValue(cards) > 21
}
