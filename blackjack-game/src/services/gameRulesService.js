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
 * @returns {number} Payout (amount to return to player's bankroll)
 * 
 * Payout rules (ONLY positive winnings, bet already deducted in placeBet):
 * - Loss (playerBust, dealerWin): 0 (bet already lost)
 * - Push: bet (return original bet)
 * - Regular win (playerWin, dealerBust): bet (return bet + equal winnings = 2x bet total, net +bet)
 * - Blackjack win: 1.5 * bet (return bet + 1.5x winnings = 2.5x bet total, net +1.5x bet)
 */
export function calculatePayout(bet, result, isPlayerBlackjack) {
  switch (result) {
    // Losses - bet already deducted in placeBet, return 0
    case 'playerBust':
    case 'dealerWin':
      return 0

    // Push - return original bet
    case 'push':
      return bet

    // Wins - return bet + winnings
    case 'playerWin':
    case 'dealerBust':
      if (isPlayerBlackjack) {
        return bet + (1.5 * bet)  // Return bet + 1.5x winnings
      }
      return bet + bet  // Return bet + equal winnings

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
