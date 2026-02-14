/**
 * gameRulesService.js
 * 
 * Determines winner, calculates payouts, applies blackjack game rules.
 * Handles bust scenarios, pushes, blackjack multiplier, and dealer AI.
 * 
 * Reference: specs/001-blackjack-game/contracts/service-contracts.md
 */

/**
 * Determines the outcome of a completed hand.
 * 
 * @param {number} playerValue - Final hand value (0-31)
 * @param {number} dealerValue - Final hand value (0-31)
 * @param {boolean} playerBust - true if player exceeded 21
 * @param {boolean} dealerBust - true if dealer exceeded 21
 * @returns {string} One of: 'playerBust', 'dealerBust', 'playerWin', 'dealerWin', 'push'
 */
export function determineWinner(playerValue, dealerValue, playerBust, dealerBust) {
  // Player bust is always immediate loss
  if (playerBust) {
    return 'playerBust'
  }

  // Dealer bust is player win (player didn't bust)
  if (dealerBust) {
    return 'dealerBust'
  }

  // Both under 21: compare values
  if (playerValue > dealerValue) {
    return 'playerWin'
  } else if (playerValue < dealerValue) {
    return 'dealerWin'
  } else {
    return 'push'
  }
}

/**
 * Calculates payout based on game result.
 * 
 * @param {number} bet - Bet amount (positive integer)
 * @param {string} result - Result from determineWinner
 * @param {boolean} isPlayerBlackjack - true if player has blackjack
 * @returns {number} Payout (positive = winnings, negative = loss, 0 = no change)
 * 
 * Payout rules:
 * - Loss (playerBust, dealerWin): -bet
 * - Regular win (playerWin, dealerBust): +bet (1:1)
 * - Blackjack win: +1.5 * bet (1.5:1)
 * - Push: 0
 */
export function calculatePayout(bet, result, isPlayerBlackjack) {
  switch (result) {
    // Losses
    case 'playerBust':
    case 'dealerWin':
      return -bet

    // Pushes
    case 'push':
      return 0

    // Wins (1:1 or 1.5:1 for blackjack)
    case 'playerWin':
    case 'dealerBust':
      if (isPlayerBlackjack) {
        return 1.5 * bet
      }
      return bet

    // Should not reach here with valid input
    default:
      return 0
  }
}

/**
 * Determines if dealer should hit (take another card).
 * Dealer hits on < 17, stands on >= 17 (per standard blackjack rules).
 * 
 * @param {number} dealerValue - Current dealer hand value (0-21)
 * @returns {boolean} true if dealer should hit, false if should stand
 * 
 * Rule: Dealer stands on 17 or higher (both hard and soft 17)
 */
export function shouldDealerHit(dealerValue) {
  return dealerValue < 17
}
