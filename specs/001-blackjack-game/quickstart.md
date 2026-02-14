# Quick Start: Blackjack Game Development

**Date**: 2026-02-14  
**Feature**: Blackjack Card Game (001-blackjack-game)

## Project Setup

### Prerequisites

- Node.js 16+ (use `node -v` to check)
- npm 7+ (use `npm -v` to check)
- Git
- VS Code (recommended)

### Installation

```bash
# 1. Navigate to project root
cd ~/work/ai/spec-kit-blackjack

# 2. Create project directory (if not exists)
mkdir blackjack-game
cd blackjack-game

# 3. Initialize with Vite + React template
npm create vite@latest . -- --template react

# 4. Install dependencies
npm install

# 5. Install testing tools
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom @vitest/ui

# 6. Install optional: easier state management debugging
npm install --save-dev redux-devtools

# Verify installation
npm run build
npm run test -- --help
```

### Project Structure

After installation, your directory should look like:

```
blackjack-game/
├── src/
│   ├── components/      # React components (to be created)
│   ├── hooks/           # Custom React hooks (to be created)
│   ├── services/        # Game logic services (to be created)
│   ├── utils/           # Utilities and constants (to be created)
│   ├── types/           # Type definitions (to be created)
│   ├── App.jsx          # Root component
│   ├── App.css          # Global styles
│   ├── index.css        # Reset styles
│   └── main.jsx         # Entry point
├── tests/               # Test files (to be created)
├── public/              # Static assets
│   └── index.html       # HTML entry point
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── README.md            # Project documentation
```

---

## Running the Game

### Development Mode (with hot reload)

```bash
# Start development server
npm run dev

# Output will show:
#   ➜  Local:   http://localhost:5173/
#   ➜  Press h to show help

# Open http://localhost:5173/ in your browser
# Any code changes auto-reload instantly
```

### Running Tests

```bash
# Run all tests once
npm run test

# Run tests in watch mode (re-run on file changes)
npm run test -- --watch

# Run tests with UI dashboard
npm run test -- --ui

# Check test coverage
npm run test -- --coverage
```

### Production Build

```bash
# Build optimized bundle
npm run build

# Output created in dist/ folder
# Test production build locally:
npm run preview
```

---

## Code Organization Guide

### Services (Game Logic - No React)

Services contain pure game logic and must be **completely testable without React**.

**Path**: `src/services/`

**Examples**:

**cardService.js** - Card creation
```javascript
export function createCard(suit, rank) {
  const cardValues = {
    'Ace': 1, '2': 2, '3': 3, '4': 4, '5': 5,
    '6': 6, '7': 7, '8': 8, '9': 9, '10': 10,
    'Jack': 10, 'Queen': 10, 'King': 10
  };
  return {
    suit,
    rank,
    value: cardValues[rank],
    id: `${suit[0]}-${rank}`
  };
}

export function createDeck() {
  const suits = ['Hearts', 'Diamonds', 'Clubs', 'Spades'];
  const ranks = ['Ace', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Jack', 'Queen', 'King'];
  const cards = [];
  for (let suit of suits) {
    for (let rank of ranks) {
      cards.push(createCard(suit, rank));
    }
  }
  return cards;
}
```

**handService.js** - Hand value calculation
```javascript
export function calculateHandValue(cards) {
  let total = 0, aces = 0;
  for (let card of cards) {
    total += card.value;
    if (card.rank === 'Ace') aces++;
  }
  while (aces > 0 && total + 10 <= 21) {
    total += 10;
    aces--;
  }
  return total;
}

export function isBlackjack(cards) {
  return cards.length === 2 && calculateHandValue(cards) === 21;
}

export function isBust(cards) {
  return calculateHandValue(cards) > 21;
}
```

**gameRulesService.js** - Winner determination
```javascript
export function determineWinner(playerValue, dealerValue, playerBust, dealerBust) {
  if (playerBust) return 'playerBust';
  if (dealerBust) return 'dealerBust';
  if (playerValue > dealerValue) return 'playerWin';
  if (dealerValue > playerValue) return 'dealerWin';
  return 'push'; // Tie
}

export function calculatePayout(bet, result, playerIsBlackjack) {
  if (result === 'playerBust' || result === 'dealerWin') return -bet;
  if (result === 'dealerBust' || result === 'playerWin') {
    return playerIsBlackjack ? bet * 1.5 : bet;
  }
  if (result === 'push') return 0;
}
```

### Hooks (State Management)

Custom React hooks manage state and game flow. They return state and action functions.

**Path**: `src/hooks/`

**useGameState.js** - Main game state
```javascript
import { useState } from 'react';

export function useGameState() {
  const [state, setState] = useState({
    bankroll: 1000,
    phase: 'betting',
    currentGame: null,
    games: [],
    deck: null,
    // ... see data-model.md for complete schema
  });

  const placeBet = (amount) => {
    if (amount > state.bankroll || amount <= 0) {
      throw new Error('Invalid bet amount');
    }
    setState(s => ({ ...s, phase: 'dealing', bankroll: s.bankroll - amount }));
  };

  const hit = () => {
    // TODO: Implement hit logic
  };

  const stand = () => {
    // TODO: Implement stand logic
  };

  return { state, placeBet, hit, stand, /* ... */ };
}
```

### Components (React UI)

Components render state and call action functions from hooks.

**Path**: `src/components/`

**Game.jsx** - Main container
```javascript
import { useGameState } from '../hooks/useGameState';
import BettingPhase from './BettingPhase';
import GameTable from './GameTable';
import Controls from './Controls';
import GameResult from './GameResult';

export default function Game() {
  const { state, placeBet, hit, stand, newGame } = useGameState();

  return (
    <div className="game-container">
      <Bankroll bankroll={state.bankroll} />
      
      {state.phase === 'betting' && (
        <BettingPhase onBet={placeBet} bankroll={state.bankroll} />
      )}
      
      {['dealing', 'playerTurn', 'dealerTurn'].includes(state.phase) && (
        <>
          <GameTable game={state.currentGame} />
          {state.phase === 'playerTurn' && (
            <Controls onHit={hit} onStand={stand} />
          )}
        </>
      )}
      
      {state.phase === 'gameOver' && (
        <GameResult game={state.currentGame} onNewHand={newGame} />
      )}
      
      <Statistics stats={state.statistics} />
    </div>
  );
}
```

### Tests

Tests are organized parallel to source code structure.

**Path**: `tests/unit/`, `tests/integration/`, `tests/contract/`

**Example Test: tests/unit/handService.test.js**
```javascript
import { describe, it, expect } from 'vitest';
import { calculateHandValue, isBlackjack, isBust } from '../../src/services/handService';

describe('handService', () => {
  describe('calculateHandValue', () => {
    it('calculates simple hand (5 + 7)', () => {
      const cards = [
        { rank: '5', value: 5 },
        { rank: '7', value: 7 }
      ];
      expect(calculateHandValue(cards)).toBe(12);
    });

    it('handles Ace as 11 when possible (A + 5 = 16)', () => {
      const cards = [
        { rank: 'Ace', value: 1 },
        { rank: '5', value: 5 }
      ];
      expect(calculateHandValue(cards)).toBe(16); // Not 6
    });

    it('handles Ace as 1 when needed (A + 9 + 5 = 15)', () => {
      const cards = [
        { rank: 'Ace', value: 1 },
        { rank: '9', value: 9 },
        { rank: '5', value: 5 }
      ];
      expect(calculateHandValue(cards)).toBe(15); // Not 25
    });
  });

  describe('isBlackjack', () => {
    it('returns true for 21 with 2 cards (Ace + King)', () => {
      const cards = [
        { rank: 'Ace', value: 1 },
        { rank: 'King', value: 10 }
      ];
      expect(isBlackjack(cards)).toBe(true);
    });

    it('returns false for 21 with 3+ cards', () => {
      const cards = [
        { rank: '7', value: 7 },
        { rank: '7', value: 7 },
        { rank: '7', value: 7 }
      ];
      expect(isBlackjack(cards)).toBe(false);
    });
  });

  describe('isBust', () => {
    it('returns true for hand > 21', () => {
      const cards = [
        { rank: 'King', value: 10 },
        { rank: 'Queen', value: 10 },
        { rank: '5', value: 5 }
      ];
      expect(isBust(cards)).toBe(true);
    });
  });
});
```

---

## Development Workflow

### Step 1: Write Test First (Red)
```bash
# Create test file: tests/unit/myFeature.test.js
# Write test that describes desired behavior
npm run test -- myFeature.test.js
# Test fails ❌
```

### Step 2: Implement Minimum Code (Green)
```bash
# Create service file: src/services/myFeature.js
# Implement just enough to pass test
npm run test -- myFeature.test.js
# Test passes ✅
```

### Step 3: Refactor (Refactor)
```bash
# Improve code quality, add comments
# Extract functions, reduce duplication
npm run test -- myFeature.test.js
# Tests still pass ✅
```

### Step 4: Commit
```bash
git add tests/unit/myFeature.test.js src/services/myFeature.js
git commit -m "feat: implement myFeature with tests"
```

---

## Common Development Tasks

### Add a New Game Service

1. Create `src/services/myService.js`
2. Create `tests/unit/myService.test.js`
3. Write test first (Red)
4. Implement service (Green)
5. Refactor for clarity
6. Commit both files together

### Add a New React Component

1. Create `src/components/MyComponent.jsx`
2. Create `tests/contract/MyComponent.test.js`
3. Test that component renders with correct props
4. Implement component
5. Test that component responds to user interaction
6. Implement handler logic
7. Commit

### Debug Game Logic

```bash
# Add console.logs in service files
npm run test -- --watch
# Tests auto-run on save, see debug output
```

### Check Code Coverage

```bash
npm run test -- --coverage
# See which lines are and aren't tested
```

---

## Troubleshooting

### Port 5173 already in use
```bash
# Kill process using the port, or use different port:
npm run dev -- --port 3000
```

### Tests not running
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run test
```

### React component not updating
```javascript
// Make sure you're calling setState, not mutating state:
setState(s => ({ ...s, newKey: newValue })); // ✅ Correct
// Not: state.newKey = newValue; // ❌ Wrong - React won't see the change
```

---

## Next Steps

1. ✅ Setup complete!
2. → Follow the TDD workflow in "Development Workflow" section
3. → Use tasks.md for task-by-task implementation guide
4. → Run `npm run test -- --watch` while coding
5. → Commit frequently with clear messages

## Resources

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Vitest Docs](https://vitest.dev)
- [React Testing Library](https://testing-library.com/react)
- [MDN: Playing cards](https://developer.mozilla.org/en-US/docs/Games/Anatomy_of_a_video_game)
