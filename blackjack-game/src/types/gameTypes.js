/**
 * types/gameTypes.js
 * 
 * JSDoc type definitions for game entities.
 * Used for IDE autocomplete and documentation.
 * 
 * Reference: specs/001-blackjack-game/data-model.md
 */

/**
 * @typedef {Object} Card
 * @property {string} suit - One of: 'Hearts', 'Diamonds', 'Clubs', 'Spades'
 * @property {string} rank - One of: 'Ace', '2'-'10', 'Jack', 'Queen', 'King'
 * @property {number} value - Numeric value: 1 for Ace, 2-9 for number cards, 10 for face cards
 * @property {string} id - Unique identifier in format 'Suit[0]-Rank' (e.g., 'H-A', 'C-K')
 */

/**
 * @typedef {Object} Deck
 * @property {Card[]} cards - Array of 52 Card objects
 * @property {number} initialSize - Original deck size (52)
 * @property {number} reshuffleThreshold - Threshold for reshuffle (13 = 25% of 52)
 */

/**
 * @typedef {Object} Hand
 * @property {Card[]} cards - Array of Card objects in this hand
 * @property {number} value - Calculated hand value (0-31)
 * @property {boolean} isBlackjack - true if 21 with exactly 2 cards
 * @property {boolean} isBust - true if value > 21
 */

/**
 * @typedef {Object} GameSession
 * @property {string} sessionId - Unique session identifier
 * @property {number} bankroll - Current chip count
 * @property {Hand[]} hands - Completed hands in this session
 * @property {Object} stats - Session statistics
 * @property {number} stats.hands - Total hands played
 * @property {number} stats.wins - Hands won
 * @property {number} stats.losses - Hands lost
 * @property {number} stats.pushes - Hands tied
 * @property {number} stats.winRate - Percentage of hands won
 */

/**
 * @typedef {Object} GameResult
 * @property {string} outcome - One of: 'playerBust', 'dealerBust', 'playerWin', 'dealerWin', 'push'
 * @property {number} payout - Chips gained (positive) or lost (negative)
 * @property {number} finalBankroll - Updated bankroll after payout
 */

export {}
