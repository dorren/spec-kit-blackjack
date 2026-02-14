# Research: Blackjack Game with React JavaScript

**Phase**: 0 - Exploration and Technical Decision Documentation  
**Date**: 2026-02-14  
**Context**: Planning implementation of blackjack card game in React

## Technology Stack Decisions

### 1. React 18.x for UI and State Management

**Decision**: Use React 18.x as the primary framework  
**Rationale**: 
- React's component model is ideal for card game UI (each card, hand, player view is a component)
- React Hooks (useState, useEffect, useContext) provide straightforward state management without external libraries
- React 18 includes automatic batching and concurrent features for smooth gameplay
- Large ecosystem for testing (React Testing Library, Vitest)
- Strong typing possible with optional TypeScript or JSDoc
- Fastest way to build interactive UI for gaming

**Alternatives Considered**:
- Vue.js: Excellent alternative, similar capabilities; React chosen for broader skill base
- Vanilla JavaScript: Would require manual UI updates and state tracking; React abstracts this complexity
- Angular: Over-engineered for single-page game; adds unnecessary complexity
- Svelte: Excellent for performance but smaller ecosystem for component libraries

**Comparison**:
| Aspect | React | Vue | Vanilla | Angular |
|--------|-------|-----|---------|---------|
| Learning Curve | Moderate | Moderate | High (for scale) | Steep |
| Performance | Excellent | Excellent | Best | Good |
| Testing | Excellent | Good | Difficult | Good |
| Ecosystem | Largest | Good | Manual | Large |
| **Score** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐ |

---

### 2. Vite as Build Tool

**Decision**: Use Vite for development and production bundling  
**Rationale**:
- Vite provides near-instant HMR (Hot Module Replacement) - critical for game development iteration
- Fast initial page load (game starts instantly)
- Simple configuration with sensible defaults
- Excellent TypeScript support if we expand to TS
- Smaller bundle size than Create React App

**Alternatives Considered**:
- Create React App: Simpler setup but slower rebuild times; Vite is modern successor
- Webpack: More control but steeper learning curve; Vite handles common cases better
- esbuild: Lower-level tool; Vite uses esbuild under the hood

---

### 3. Vitest + React Testing Library for Testing

**Decision**: Use Vitest (Vite-native test runner) + React Testing Library  
**Rationale**:
- Vitest is designed for Vite projects, shares config
- React Testing Library enforces testing user interactions (not implementation details)
- Great for card game: test that cards display correctly, buttons respond to clicks, game progresses properly
- Fast test execution, excellent IDE integration

**Alternatives Considered**:
- Jest + React Testing Library: Excellent option; Vitest is faster with Vite
- Mocha/Chai: Lower-level; overkill complexity for component testing
- Cypress/Playwright: End-to-end testing tools; useful later for integration testing but not primary unit testing

---

### 4. localStorage for Session Persistence

**Decision**: Use browser localStorage for bankroll and session history  
**Rationale**:
- MVP has no backend requirement
- localStorage persists across browser refreshes/closes within single domain
- Simple key-value API fits our needs perfectly
- ~5-10MB storage limit per domain is more than sufficient (10KB per session)
- No external dependencies needed

**Alternatives Considered**:
- IndexedDB: Over-powered for our data volume and structure
- Node.js backend + database: Adds complexity; not required for MVP
- sessionStorage: Lost when browser closes; bankroll would reset
- Cloud sync: Too much scope for MVP

---

### 5. Custom Hooks for Game State and Logic

**Decision**: Use custom React Hooks (useGameState, useGameLogic) instead of Redux/Context API  
**Rationale**:
- Custom hooks are simpler than Redux for single-page, single-player game
- No need for global state across multiple unrelated components
- Game state lives in one custom hook, passed to component tree
- Easy to test: hooks are just functions
- Scales well to our problem size (under 2000 LOC expected)

**Alternatives Considered**:
- Redux: Excellent for complex multi-feature apps; overkill here
- Zustand: Lightweight store; still unnecessary since we have one main component tree
- Context API + useContext: Works but less organized than custom hook that encapsulates state + logic
- Props drilling: Direct prop passing works fine with our shallow component tree

---

## Game Logic Architecture Decisions

### 6. Service Layer Pattern for Game Rules

**Decision**: Isolate game rules (card values, winner determination, payouts) into separate service modules  
**Rationale**:
- Game rules must be 100% testable independent of React
- Services are pure functions (deterministic, no side effects)
- Easy to verify against specification requirements
- Services can be reused if we ever add a CLI or backend

**Example Service**: `gameRulesService.js`
```javascript
// Pure functions, no React dependency
export function calculateHandValue(cards) { ... }
export function determineWinner(playerValue, dealerValue) { ... }
export function calculatePayout(bet, outcome) { ... }
```

**Services Identified**:
- `cardService.js` - Creates cards, manages deck initialization
- `deckService.js` - Shuffle algorithm, deals cards
- `handService.js` - Hand value calculation with Ace logic
- `gameRulesService.js` - Winner determination, bust detection, payout calculation
- `storageService.js` - localStorage wrapper (abstraction layer)

---

### 7. Hand Value Calculation (Ace Handling)

**Decision**: Always use 1 for Aces initially, then convert high-value Aces to 11 as needed  
**Rationale**:
- Algorithm: Sum all cards with Ace=1. If sum < 11 and we have Aces, convert one Ace from 1 to 11 (add 10)
- Guarantees maximum value without busting
- Works for all combinations (e.g., A-2-3 = 16, A-5 = 16, A-K = 21)

**Pseudo-code**:
```javascript
function calculateHandValue(cards) {
  let total = 0;
  let aces = 0;
  
  for (let card of cards) {
    total += card.value; // Ace = 1, 2-9 = face value, 10/J/Q/K = 10
    if (card.rank === 'Ace') aces++;
  }
  
  while (aces > 0 && total + 10 <= 21) {
    total += 10;
    aces--;
  }
  
  return total;
}
```

---

### 8. Dealer Automation Logic

**Decision**: Dealer (AI) must hit on 16 or less, stand on 17 or higher (includes soft 17)  
**Rationale**:
- Follows standard casino blackjack rules (most common variant)
- Simple rule set to implement and verify
- Specification mandates this behavior (FR-007)
- No randomness needed for dealer (just rule application)

---

## State Management Schema

**Game State Shape** (defined in data-model.md):
```javascript
{
  // Game flow control
  phase: 'betting' | 'dealing' | 'playerTurn' | 'dealerTurn' | 'complete',
  
  // Cards and hands
  deck: Card[],
  playerHand: Card[],
  dealerHand: Card[],
  dealerHidden: boolean, // Is dealer's 2nd card hidden?
  
  // Betting
  betAmount: number,
  bankroll: number,
  
  // Game outcome
  result: 'win' | 'loss' | 'push' | null,
  resultMessage: string,
  
  // Statistics
  statistics: {
    handsPlayed: number,
    wins: number,
    losses: number,
    pushes: number,
    totalWinnings: number
  }
}
```

---

## Performance Targets

| Operation | Target | Method |
|-----------|--------|--------|
| Card deal animation | <100ms | CSS transitions, no heavy JS |
| Hand value recalc | <10ms | Simple arithmetic, no loops |
| Deck shuffle | <50ms | Fisher-Yates shuffle algorithm |
| UI re-render | <50ms | React batching, minimal re-renders |
| Game loop latency | <100ms | requestAnimationFrame for smooth visuals |

---

## Testing Strategy

**Unit Tests** (Vitest): Game services with 100% coverage
- Card operations (creation, shuffling)
- Hand value calculation (all Ace combinations, high cards, low cards)
- Winner determination (win, loss, bust, blackjack, push scenarios)
- Payout calculation (1:1, 1.5:1, refunds)

**Integration Tests** (React Testing Library): Full game flows
- Complete hand from bet → deal → play → result
- Multiple consecutive hands with bankroll tracking
- Invalid input handling (over-betting, invalid actions)

**Contract Tests**: Component and hook interfaces
- useGameState hook returns expected shape
- Components render correctly with given props
- Game rules service produces deterministic results

---

## Development Workflow

**Setup Phase**:
1. Create React project with Vite
2. Install dependencies (React, Testing Library, Vitest)
3. Create project structure per plan.md
4. Set up ESLint and Prettier for code quality

**Test-Driven Development** (per Constitution):
1. Write test for behavior
2. Verify test fails
3. Implement minimum code to pass test
4. Refactor to improve quality
5. Repeat per task

**Commit Strategy**:
- One feature = one commit with descriptive message
- Tests always included with implementation
- Each commit must pass all tests and linting

---

## Browser Support

**Target Browsers**:
- Chrome 90+ (latest 2 versions)
- Firefox 88+
- Safari 14+
- Edge 90+

**No Internet Explorer support** (React 18 requires modern browsers)

---

## Known Constraints and Limitations

1. **Single-player only**: MVP doesn't support multiplayer
2. **No persistence across browsers**: Data is per-browser localStorage (not synced)
3. **No sound/animations for MVP**: Can be added post-launch
4. **Standard rules only**: No insurance, side bets, or split (can be added later)
5. **Single deck**: No shoe mechanics (multiple decks can be added)

---

## Next Steps

- ✅ Research phase complete
- → Phase 1: Create data-model.md, contracts/, quickstart.md
- → Phase 2: Generate tasks.md with implementation breakdown
- → Phase 3: Begin TDD implementation following task priority
