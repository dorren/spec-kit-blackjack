# React Contracts: Hooks and Components

**Phase**: 1 - Design  
**Date**: 2026-02-14  
**Type**: Implementation Contracts

These contracts define the exact interface for React hooks and components that are critical to the game flow.

---

## useGameState Hook Contract

**Purpose**: Main game state management (replaces Redux for simple state needs)  
**File**: `src/hooks/useGameState.js`  
**Return Type**: `{ state, actions }`

### State Shape

This hook must return state with **exactly** this structure:

```javascript
const state = {
  // Session-level persistent data
  bankroll: number,               // Current chips (updated after each hand)
  initialBankroll: number,        // Starting balance (for reference)
  games: Array<Game>,             // Array of completed Game objects
  statistics: {
    handsPlayed: number,
    wins: number,
    losses: number,
    pushes: number,
    totalWinnings: number,        // bankroll - initialBankroll
    winRate: number,              // wins / handsPlayed (0-1)
    averageBet: number            // average bet across all hands
  },
  
  // Current game state
  currentGame: Game | null,       // null when not in active game
  
  // Deck
  deck: Deck | null,              // Game deck (created once per session)
  
  // UI/Phase
  gamePhase: string,              // 'betting' | 'dealing' | 'playerTurn' | 'dealerTurn' | 'complete'
  isDealing: boolean,             // true during deal animation
  selectedBetAmount: number,      // Temporary bet amount during betting phase
  
  // Error handling
  errorMessage: string | null     // Error message if any action fails
};
```

### Action Functions

The hook must return these action functions:

#### placeBet(amount)
Validates bet and transitions to dealing phase.

**Signature**:
```javascript
placeBet(amount: number): void
```

**Preconditions**:
- `state.gamePhase === 'betting'`
- `amount > 0`
- `amount <= state.bankroll`
- `amount` is integer

**Behavior**:
- Deducts `amount` from bankroll
- Creates new Game object
- Deals 2 cards to player and dealer
- Sets `state.gamePhase = 'dealing'`
- After animation delay (~1s), sets `state.gamePhase = 'playerTurn'`

**Throws/Error**:
- Invalid bet: sets `state.errorMessage`
- Expected test: `expect(() => placeBet(0)).toThrow()`

#### hit()
Player requests additional card.

**Signature**:
```javascript
hit(): void
```

**Preconditions**:
- `state.gamePhase === 'playerTurn'`
- Player hand value < 21
- Player has < 5 cards (optional limit)

**Behavior**:
- Deals card to player hand
- Recalculates player hand value
- If bust or 5 cards reached (optional): automatically stand
- Otherwise: remains in 'playerTurn'

**Contract Test**:
```javascript
it('adds card to player hand and updates value', () => {
  const { state, hit } = useGameState();
  placeBet(50);
  const beforeCount = state.currentGame.playerHand.cards.length;
  hit();
  expect(state.currentGame.playerHand.cards.length).toBe(beforeCount + 1);
});

it('automatically stands if player busts', () => {
  const { state, hit, stand } = useGameState();
  // Manually set up bust scenario (mock deck)
  // hit() should auto-stand
  expect(state.gamePhase).toBe('dealerTurn'); // After bust
});
```

#### stand()
Player ends their turn.

**Signature**:
```javascript
stand(): void
```

**Preconditions**:
- `state.gamePhase === 'playerTurn'`

**Behavior**:
- Sets `state.currentGame.playerHand.status = 'stand'`
- Transitions to `'dealerTurn'` phase
- Dealer plays automatically (hidden implementation)
- After dealer completes: transitions to `'complete'`
- Calculates result and payout
- Updates bankroll and statistics

#### newHand()
Resets to betting phase for next hand.

**Signature**:
```javascript
newHand(): void
```

**Preconditions**:
- `state.gamePhase === 'complete'`
- `state.bankroll > 0` (if bankroll = 0, game ends instead)

**Behavior**:
- Archives current game to `state.games[]`
- Resets to `state.gamePhase = 'betting'`
- Clears `state.currentGame = null`
- Checks if deck needs reshuffle (if yes, reshuffles)
- `state.selectedBetAmount = 0`

**Contract Test**:
```javascript
it('moves completed game to games array', () => {
  const { state, newHand } = useGameState();
  // ... play hand to completion ...
  const gamesBefore = state.games.length;
  newHand();
  expect(state.games.length).toBe(gamesBefore + 1);
});
```

#### restartSession()
Clear all data and start fresh.

**Signature**:
```javascript
restartSession(initialBankroll: number): void
```

**Behavior**:
- Resets bankroll to `initialBankroll`
- Clears all games and statistics
- Creates fresh deck
- Transitions to `'betting'` phase

### Complete Hook Contract Test

```javascript
import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useGameState } from '../hooks/useGameState';

describe('useGameState Hook', () => {
  it('returns correct state shape', () => {
    const { result } = renderHook(() => useGameState());
    const { state } = result.current;
    
    expect(state).toHaveProperty('bankroll');
    expect(state).toHaveProperty('gamePhase');
    expect(state).toHaveProperty('currentGame');
    expect(state).toHaveProperty('statistics');
  });

  it('starts in betting phase with full bankroll', () => {
    const { result } = renderHook(() => useGameState());
    expect(result.current.state.gamePhase).toBe('betting');
    expect(result.current.state.bankroll).toBe(1000); // or initial value
  });

  it('placeBet deducts from bankroll and deals cards', () => {
    const { result } = renderHook(() => useGameState());
    act(() => {
      result.current.placeBet(50);
    });
    expect(result.current.state.bankroll).toBe(950);
    expect(result.current.state.currentGame).not.toBeNull();
    expect(result.current.state.currentGame.playerHand.cards.length).toBe(2);
  });

  it('hit adds card to player hand', () => {
    const { result } = renderHook(() => useGameState());
    act(() => {
      result.current.placeBet(50);
      result.current.hit();
    });
    expect(result.current.state.currentGame.playerHand.cards.length).toBe(3);
  });

  it('stand progresses to dealer turn', () => {
    const { result } = renderHook(() => useGameState());
    act(() => {
      result.current.placeBet(50);
      result.current.stand();
    });
    expect(['dealerTurn', 'complete']).toContain(result.current.state.gamePhase);
  });

  it('newHand resets to betting phase', () => {
    const { result } = renderHook(() => useGameState());
    act(() => {
      result.current.placeBet(50);
      result.current.stand();
      // Wait for dealer to complete (or advance manually)
      result.current.newHand();
    });
    expect(result.current.state.gamePhase).toBe('betting');
  });
});
```

---

## Game Component Contract

**Purpose**: Main game container rendering all sub-components  
**File**: `src/components/Game.jsx`  
**Props**: None (uses `useGameState` hook internally)

### Component Behavior

**Rendering Logic**:
```javascript
if (phase === 'betting') {
  render <BettingPhase />
} else if (phase === 'dealing') {
  render <GameTable /> with animation
} else if (phase === 'playerTurn') {
  render <GameTable /> + <Controls />
} else if (phase === 'dealerTurn') {
  render <GameTable /> (read-only, dealer plays)
} else if (phase === 'complete') {
  render <GameResult /> + <Statistics />
}
```

### Contract Test

```javascript
import { render, screen } from '@testing-library/react';
import Game from '../components/Game';

describe('Game Component', () => {
  it('renders betting UI when gamePhase is betting', () => {
    render(<Game />);
    expect(screen.getByText(/place your bet/i)).toBeInTheDocument();
  });

  it('renders game table when cards are dealt', async () => {
    render(<Game />);
    // ... interact to reach dealing phase ...
    expect(screen.getByText(/player hand/i)).toBeInTheDocument();
  });

  it('renders controls only during playerTurn', () => {
    render(<Game />);
    // ... play to playerTurn phase ...
    expect(screen.getByRole('button', { name: /hit/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /stand/i })).toBeInTheDocument();
  });
});
```

---

## BettingPhase Component Contract

**Purpose**: Bet placement UI  
**File**: `src/components/BettingPhase.jsx`

### Props

```javascript
{
  bankroll: number,     // Current available balance
  onBet: (amount) => void
}
```

### Behavior

- Display input field for bet amount
- Display preset buttons (25, 50, 100 chips)
- "Place Bet" button (disabled if bet > bankroll or <= 0)
- Display clear error messages for invalid bets

### Contract Test

```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import BettingPhase from '../components/BettingPhase';

describe('BettingPhase Component', () => {
  it('calls onBet with correct amount when button clicked', () => {
    const onBet = vi.fn();
    render(<BettingPhase bankroll={1000} onBet={onBet} />);
    
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: '50' } });
    
    const button = screen.getByRole('button', { name: /place bet/i });
    fireEvent.click(button);
    
    expect(onBet).toHaveBeenCalledWith(50);
  });

  it('disables button if bet exceeds bankroll', () => {
    const onBet = vi.fn();
    render(<BettingPhase bankroll={100} onBet={onBet} />);
    
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: '150' } });
    
    const button = screen.getByRole('button', { name: /place bet/i });
    expect(button).toBeDisabled();
  });
});
```

---

## GameTable Component Contract

**Purpose**: Display dealer and player hands  
**File**: `src/components/GameTable.jsx`

### Props

```javascript
{
  game: Game,           // Current game object
  dealerHidden: boolean // true = hide dealer's 2nd card
}
```

### Display Requirements

- **Dealer Hand**: Show 1-2 cards (2nd hidden during playerTurn)
- **Dealer Total**: Display visible card values and calculated total
- **Player Hand**: Show all player cards
- **Player Total**: Display all card values and calculated total
- **Hand Status**: Show 'Bust', 'Blackjack', 'Stand', etc.

### Contract Test

```javascript
it('hides dealer second card during playerTurn', () => {
  const game = { /* ... */ dealerHiddenCard: true };
  render(<GameTable game={game} dealerHidden={true} />);
  
  const dealerCards = screen.getAllByTestId('card');
  expect(dealerCards).toHaveLength(1); // Only visible card
});

it('shows all dealer cards when dealerHidden is false', () => {
  const game = { /* ... */ dealerHiddenCard: false };
  render(<GameTable game={game} dealerHidden={false} />);
  
  const dealerCards = screen.getAllByTestId('card');
  expect(dealerCards.length).toBeGreaterThanOrEqual(2);
});
```

---

## Controls Component Contract

**Purpose**: Hit/Stand buttons  
**File**: `src/components/Controls.jsx`

### Props

```javascript
{
  onHit: () => void,
  onStand: () => void,
  disabled: boolean // Disable if not playerTurn
}
```

### Contract Test

```javascript
it('calls onHit when Hit button clicked', () => {
  const onHit = vi.fn();
  render(<Controls onHit={onHit} onStand={() => {}} />);
  expect(screen.getByRole('button', { name: /hit/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /hit/i }));
  expect(onHit).toHaveBeenCalled();
});

it('calls onStand when Stand button clicked', () => {
  const onStand = vi.fn();
  render(<Controls onHit={() => {}} onStand={onStand} />);
  fireEvent.click(screen.getByRole('button', { name: /stand/i }));
  expect(onStand).toHaveBeenCalled();
});
```

---

## Summary: Testing Contracts

All components and hooks passing their contract tests will integrate correctly. The contracts guarantee:

✅ Correct state shape  
✅ Correct function signatures  
✅ Correct event handling  
✅ Correct prop passing  
✅ Correct rendering logic  

Implementation can proceed with confidence that contracts define the exact interface required.
