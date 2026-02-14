# Data Model: Blackjack Game

**Phase**: 1 - Design  
**Date**: 2026-02-14  
**Feature**: [001-blackjack-game](spec.md)

## Overview

This document defines the core data structures and game state for the blackjack game. All game logic operates on these entities. The model is technology-agnostic (no React-specific code); entities are plain JavaScript objects.

---

## Core Entities

### Card

A single playing card with suit and rank.

```javascript
/**
 * @typedef {Object} Card
 * @property {string} suit - 'Hearts', 'Diamonds', 'Clubs', or 'Spades'
 * @property {string} rank - 'Ace', '2' through '10', 'Jack', 'Queen', 'King'
 * @property {number} value - Blackjack numeric value (Ace=1, 2-9=face, 10-K=10)
 * @property {string} id - Unique identifier (e.g., "H-A", "C-K")
 */
const card = {
  suit: 'Hearts',
  rank: 'Ace',
  value: 1, // Aces always start as 1; hand calculation converts to 11
  id: 'H-A'
};
```

**Value Mapping**:
- Ace: 1 (converted to 11 during hand calculation if beneficial)
- 2-9: Face value
- 10, Jack, Queen, King: 10

---

### Hand

A collection of cards held by player or dealer, with calculated properties.

```javascript
/**
 * @typedef {Object} Hand
 * @property {Card[]} cards - Array of cards in hand
 * @property {number} value - Current hand value (considering Aces)
 * @property {boolean} isBust - True if value > 21
 * @property {boolean} isBlackjack - True if exactly 2 cards totaling 21
 * @property {string} status - 'active', 'stand', 'bust', 'blackjack'
 */
const hand = {
  cards: [
    { suit: 'Hearts', rank: 'Ace', value: 1, id: 'H-A' },
    { suit: 'Spades', rank: 'King', value: 10, id: 'S-K' }
  ],
  value: 21,
  isBust: false,
  isBlackjack: true,
  status: 'blackjack'
};
```

**Status Values**:
- `'active'`: Player can Hit or Stand
- `'stand'`: Player has chosen to Stand
- `'bust'`: Hand value exceeds 21
- `'blackjack'`: Exactly 21 with 2 cards (player only; dealer blackjack is status 'stand' with value 21)

**Invariants**:
- If `isBust` is true, `value > 21`
- If `isBlackjack` is true, `cards.length === 2 && value === 21`
- `isBust` and `isBlackjack` are mutually exclusive

---

### Deck

Standard 52-card deck with shuffle and deal operations.

```javascript
/**
 * @typedef {Object} Deck
 * @property {Card[]} cards - Remaining cards in deck
 * @property {number} initialSize - Original deck size (52)
 * @property {number} reshuffleThreshold - Reshuffle when cards.length <= this (13, which is 25%)
 */
const deck = {
  cards: [
    { suit: 'Hearts', rank: 'Ace', value: 1, id: 'H-A' },
    // ... 51 more cards
  ],
  initialSize: 52,
  reshuffleThreshold: 13
};
```

**Operations**:
- `shuffle()`: Fisher-Yates algorithm, randomizes card order in-place
- `deal()`: Remove and return top card from deck
- `needsReshuffle()`: Return true if remaining cards <= threshold (25%)
- `reset()`: Create fresh 52-card deck and shuffle

**Reshuffle Logic**:
- When hand completes: check if `deck.cards.length <= 13` (25% of 52)
- If true: instantly reshuffle before next bet phase (no animation delay)
- Both player and dealer should receive new card from freshly shuffled deck if reshuffle triggered

---

### Game (Single Hand)

Represents one complete hand of blackjack from bet to outcome.

```javascript
/**
 * @typedef {Object} Game
 * @property {string} id - Unique game identifier
 * @property {string} phase - Game phase: 'betting', 'dealing', 'playerTurn', 'dealerTurn', 'complete'
 * @property {Hand} playerHand - Player's current hand
 * @property {Hand} dealerHand - Dealer's current hand
 * @property {boolean} dealerHiddenCard - True if dealer's 2nd card should be hidden
 * @property {number} betAmount - Current bet in chips
 * @property {string} result - Outcome: 'playerBlackjack', 'playerWin', 'dealerWin', 'playerBust', 'dealerBust', 'push', null
 * @property {string} resultMessage - Human-readable result (e.g., "Blackjack! 1.5x Payout")
 * @property {number} payout - Amount won/lost (can be negative)
 * @property {number} timestamp - Game start time (milliseconds)
 */
const game = {
  id: 'game-1707914400000',
  phase: 'playerTurn',
  playerHand: {
    cards: [
      { suit: 'Hearts', rank: 'King', value: 10, id: 'H-K' },
      { suit: 'Diamonds', rank: '7', value: 7, id: 'D-7' }
    ],
    value: 17,
    isBust: false,
    isBlackjack: false,
    status: 'active'
  },
  dealerHand: {
    cards: [
      { suit: 'Clubs', rank: '6', value: 6, id: 'C-6' },
      { suit: 'Spades', rank: 'Queen', value: 10, id: 'S-Q' } // Hidden
    ],
    value: 16, // Shows only visible card(s) initially
    isBust: false,
    isBlackjack: false,
    status: 'active'
  },
  dealerHiddenCard: true,
  betAmount: 50,
  result: null,
  resultMessage: null,
  payout: 0,
  timestamp: 1707914400000
};
```

**Phase Transitions**:
```
betting → (player places bet) → dealing → (2 cards dealt to each) → 
playerTurn → (hit/stand/bust) → dealerTurn → (dealer plays) → 
complete → (result determined) → [back to betting for next hand]
```

**Result Values** (set when phase becomes 'complete'):
- `'playerBlackjack'`: Player has 21 with exactly 2 cards, dealer does not have blackjack
- `'playerWin'`: Player closer to 21 without busting
- `'dealerWin'`: Dealer closer to 21 without busting
- `'playerBust'`: Player exceeded 21 first
- `'dealerBust'`: Dealer exceeded 21, player didn't
- `'push'`: Both hands have same value (tie)

---

### GameSession

Tracks continuous play across multiple hands.

```javascript
/**
 * @typedef {Object} GameSession
 * @property {string} id - Session identifier
 * @property {number} bankroll - Current chip balance
 * @property {number} initialBankroll - Starting balance
 * @property {Game[]} games - Array of completed games
 * @property {Statistics} statistics - Aggregate statistics
 * @property {number} createdAt - Session start time (ms)
 * @property {number} lastActivityAt - Last game completion time (ms)
 */
const session = {
  id: 'session-1707914400000',
  bankroll: 950,
  initialBankroll: 1000,
  games: [
    // Array of completed Game objects
  ],
  statistics: {
    handsPlayed: 5,
    wins: 3,
    losses: 1,
    pushes: 1,
    totalWinnings: -50,
    winRate: 0.60,
    averageBet: 50
  },
  createdAt: 1707914400000,
  lastActivityAt: 1707914500000
};
```

---

### Statistics

Aggregate gameplay metrics for a session.

```javascript
/**
 * @typedef {Object} Statistics
 * @property {number} handsPlayed - Total hands completed
 * @property {number} wins - Player wins (not including blackjacks or pushes)
 * @property {number} losses - Player losses (not including busts, but dealer busts count as wins)
 * @property {number} pushes - Ties (both hands same value)
 * @property {number} totalWinnings - Net chips (positive = profit, negative = loss)
 * @property {number} winRate - Percentage of hands won (wins / handsPlayed)
 * @property {number} averageBet - Average bet size across all hands
 */
const statistics = {
  handsPlayed: 20,
  wins: 8,
  losses: 10,
  pushes: 2,
  totalWinnings: -100,
  winRate: 0.40, // 8 wins out of 20 = 40%
  averageBet: 50
};
```

**Calculation Rules**:
- `handsPlayed = wins + losses + pushes`
- `winRate = wins / handsPlayed` (as decimal, 0.0 to 1.0)
- `totalWinnings = final_bankroll - initialBankroll`
- `averageBet = sum of all bets / handsPlayed`

---

## State Management Schema

Complete React game state shape in `useGameState` hook:

```javascript
const [state, setState] = useState({
  // Session-level
  bankroll: 1000,
  initialBankroll: 1000,
  games: [],
  statistics: {
    handsPlayed: 0,
    wins: 0,
    losses: 0,
    pushes: 0,
    totalWinnings: 0,
    winRate: 0,
    averageBet: 0
  },
  
  // Current game
  currentGame: null, // Game object or null between hands
  
  // Deck
  deck: null, // Deck object shared across session
  
  // UI state
  selectedBetAmount: 0,
  gamePhase: 'betting', // 'betting', 'dealing', 'playerTurn', 'dealerTurn', 'gameOver'
  isDealing: false, // Animation flag
  isDealerTurn: false,
  gameOver: false,
  
  // Error/validation
  errorMessage: null
});
```

---

## Relationships

```
GameSession
├── games[] (Game[])
│   ├── playerHand (Hand)
│   │   └── cards[] (Card[])
│   └── dealerHand (Hand)
│       └── cards[] (Card[])
├── deck (Deck)
│   └── cards[] (Card[])
└── statistics (Statistics)
```

---

## Invariants and Constraints

**Game Invariants**:
- During 'playerTurn': player can only have 2-5 cards
- During 'dealerTurn': dealer cannot act on user input
- During 'complete' phase: no new cards can be added
- Dealer's 2nd card is hidden until dealer's turn begins
- Once phase is 'complete', cannot return to 'playerTurn' or 'dealerTurn'

**Bankroll Invariants**:
- `bankroll >= 0` always (game ends when bankroll reaches 0)
- Bet amount must be `0 < bet <= bankroll`
- After game completes, `bankroll` is updated by payout
- `statistics.totalWinnings = bankroll - initialBankroll`

**Deck Invariants**:
- Deck always contains 0-52 cards
- Each card in deck is unique (no duplicates)
- After shuffle, all 52 cards are in the deck
- No card appears in both deck and hand

**Hand Invariants**:
- Player hand always has 2-5 cards
- Dealer hand always has 2 cards (during playerTurn, showing only 1)
- A bust hand cannot have new cards added
- A stand hand cannot have new cards added

---

## Data Persistence

**Stored in localStorage** (via `storageService.js`):
- `blackjack_session`: Complete GameSession object (bankroll, statistics, game history)
- `blackjack_deck`: Current Deck state (for resuming interrupted hand)
- `blackjack_currentGame`: Current Game object if in progress

**Stored in Memory** (during gameplay):
- Card render cache (optimized re-renders)
- Animation state (for smooth transitions)
- UI interaction state (hover states, animations)

**Not Persisted**:
- React component internal state (re-created on page load)
- Transient UI animations
- Dealer thinking delays (optional for UX)

---

## Example: Complete Game Flow States

### State 1: Betting Phase
```javascript
{
  gamePhase: 'betting',
  currentGame: null,
  bankroll: 1000,
  selectedBetAmount: 50,
  errorMessage: null
}
```

### State 2: Player Dealt Cards
```javascript
{
  gamePhase: 'playerTurn',
  currentGame: {
    phase: 'playerTurn',
    playerHand: { cards: [cardA, card2], value: 17, status: 'active' },
    dealerHand: { cards: [dealerCard, ?], value: 10, status: 'active' },
    dealerHiddenCard: true,
    betAmount: 50,
    result: null
  },
  bankroll: 950, // 1000 - 50 bet
  isDealing: true
}
```

### State 3: Player Took Hit
```javascript
{
  gamePhase: 'playerTurn',
  currentGame: {
    phase: 'playerTurn',
    playerHand: { cards: [cardA, card2, card3], value: 25, status: 'bust', isBust: true },
    dealerHand: { ... },
    betAmount: 50,
    result: 'playerBust'
  },
  gamePhase: 'gameOver'
}
```

### State 4: Hand Complete
```javascript
{
  gamePhase: 'betting', // Back to betting phase
  currentGame: null,
  bankroll: 900, // Lost -50 on previous hand
  games: [ ...previousGames, completedGame ],
  statistics: {
    handsPlayed: 6,
    wins: 4,
    losses: 2,
    pushes: 0,
    totalWinnings: -100,
    winRate: 0.67
  }
}
```
