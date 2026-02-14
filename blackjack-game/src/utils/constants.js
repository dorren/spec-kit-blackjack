/**
 * utils/constants.js
 * 
 * Game-wide constants and configuration values.
 * Reference: specs/001-blackjack-game/ (plan.md, research.md)
 */

// Game Rules
export const GAME_RULES = {
  // Card values
  ACE_LOW_VALUE: 1,
  ACE_HIGH_VALUE: 11,
  FACE_CARD_VALUE: 10,
  BLACKJACK_HAND_SIZE: 2,
  BLACKJACK_VALUE: 21,

  // Dealer strategy
  DEALER_HIT_THRESHOLD: 17,

  // Payouts
  LOSS_MULTIPLIER: -1, // Loss: -bet
  WIN_MULTIPLIER: 1, // Win: +bet
  BLACKJACK_MULTIPLIER: 1.5, // Blackjack: +1.5*bet
  PUSH_MULTIPLIER: 0 // Push: 0

  // No double-down, split, or insurance in MVP
}

// Deck Configuration
export const DECK_CONFIG = {
  STANDARD_DECK_SIZE: 52,
  SUITS: ['Hearts', 'Diamonds', 'Clubs', 'Spades'],
  RANKS: ['Ace', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Jack', 'Queen', 'King'],

  // Reshuffle at 25% (13 cards remaining for 52-card deck)
  RESHUFFLE_THRESHOLD_PERCENT: 0.25
}

// Initial Bankroll (from .env)
export const DEFAULT_BANKROLL = 1000

// Session Configuration
export const SESSION_CONFIG = {
  STORAGE_KEY_PREFIX: 'blackjack_session_',
  DEFAULT_SESSION_ID: 'default'
}

// Game Phases (for future game flow)
export const GAME_PHASES = {
  IDLE: 'idle',
  BETTING: 'betting',
  DEALING: 'dealing',
  PLAYING: 'playing',
  DEALER_TURN: 'dealer_turn',
  GAME_OVER: 'game_over'
}

// Result Types
export const RESULT_TYPES = {
  PLAYER_BUST: 'playerBust',
  DEALER_BUST: 'dealerBust',
  PLAYER_WIN: 'playerWin',
  DEALER_WIN: 'dealerWin',
  PUSH: 'push'
}

// Suit and Rank Abbreviations
export const CARD_ABBREVIATIONS = {
  SUIT_MAP: {
    Hearts: 'H',
    Diamonds: 'D',
    Clubs: 'C',
    Spades: 'S'
  },
  RANK_MAP: {
    Ace: 'A',
    Jack: 'J',
    Queen: 'Q',
    King: 'K'
  }
}
