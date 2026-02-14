# Blackjack Card Game

A fully playable, test-driven single-player blackjack card game built with React, Vite, and Vitest.

## Features

- **Complete Blackjack Gameplay**: Deal cards, hit, stand, and determine winners
- **Betting System**: Place bets with bankroll management and standard payouts (1:1 for wins, 1.5:1 for blackjack)
- **Game Statistics**: Track hands played, win rate, and total winnings
- **Persistent Sessions**: Save game state to browser's localStorage
- **Responsive Design**: Works on desktop, tablet, and mobile

## Technology Stack

- **Frontend**: React 18.x
- **Build Tool**: Vite 7.x (for fast development and optimized builds)
- **Testing**: Vitest + React Testing Library
- **Code Quality**: ESLint + Prettier
- **Storage**: Browser localStorage (no backend required)

## Project Structure

```
blackjack-game/
├── src/
│   ├── components/        # React UI components
│   ├── hooks/             # Custom React hooks (useGameState, etc.)
│   ├── services/          # Pure game logic (card, deck, hand, rules)
│   ├── utils/             # Constants, validators, helpers
│   ├── types/             # JSDoc type definitions
│   ├── App.jsx            # Root component
│   ├── index.jsx          # React entry point
│   └── index.css          # Global styles
├── tests/
│   ├── unit/              # Service layer tests (no React)
│   ├── integration/       # Game flow tests (cross-service)
│   └── contract/          # Hook & component contract tests
├── public/                # Static assets
├── index.html             # HTML entry
├── vite.config.js         # Vite & Vitest configuration
├── package.json           # Dependencies and scripts
├── .eslintrc.json         # ESLint configuration
├── .prettierrc             # Prettier configuration
└── .env                   # Environment variables
```

## Installation

```bash
# Install dependencies
npm install

# Start development server (HMR enabled)
npm run dev

# Run tests in watch mode
npm run test:watch

# Run tests with UI
npm run test:ui

# Check code quality
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

## Development Workflow

This project follows **Test-Driven Development (TDD)**:

1. **Red**: Write test first (test should fail)
2. **Green**: Implement code to make test pass
3. **Refactor**: Improve code while keeping tests green

### Example: Adding a new feature

```bash
# 1. Write test file
echo "describe('newFeature', () => { it('should...', () => { expect(...) }) })" > tests/unit/newFeature.test.js

# 2. Run tests (should fail)
npm run test:watch

# 3. Implement feature in src/services/newFeature.js

# 4. Tests pass ✓

# 5. Refactor and verify tests still pass

# 6. Commit
git commit -m "feat: implement newFeature"
```

## Game Rules

- **Deal**: Player and dealer each receive 2 cards
- **Hand Value**: Number cards = face value, face cards = 10, Aces = 1 or 11 (maximized without bust)
- **Player Turn**: Hit (take card) or Stand (end turn)
- **Dealer Turn**: Automatically hits on < 17, stands on ≥ 17
- **Winner**: Closest to 21 without busting wins
- **Blackjack**: 21 with exactly 2 cards (1.5x payout multiplier)
- **Bust**: Hand exceeding 21 loses immediately
- **Push**: Tie (same value) = bet returned
- **Reshuffle**: Automatic at 25% deck remaining (13 cards)

## Testing

```bash
# Run all tests once
npm run test

# Watch mode (re-run on file change)
npm run test:watch

# UI test runner (visual browser interface)
npm run test:ui

# Coverage report (80%+ target)
npm run test:coverage
```

### Test Categories

- **Unit Tests** (50+): Service layer - pure logic, no React
- **Integration Tests** (25+): Game flow scenarios across services
- **Contract Tests** (56+): Hook & component interfaces
- **Total**: 130+ tests

## Game Phases

### Phase 1: Setup (Infrastructure) ✅ COMPLETE
- ✅ Project initialization with Vite
- ✅ Dependencies and tooling configured
- ✅ Directory structure and configuration files

### Phase 2: Foundational Services (Logic Layer)
- Services: Card, Deck, Hand, Game Rules, Storage
- 50+ unit tests for 100% coverage

### Phase 3: User Story 1 - Play Single Hand (MVP)
- Core gameplay: deal, hit, stand, determine winner
- Main Game component and hooks

### Phase 4: User Story 2 - Betting System
- Betting phase UI, bankroll management, payouts

### Phase 5: User Story 3 - Game Statistics
- Statistics tracking and localStorage persistence

### Phase 6: Polish & Optimization
- Error handling, documentation, performance, accessibility

## Environment Variables

```
VITE_INITIAL_BANKROLL=1000              # Starting chip balance
VITE_RESHUFFLE_THRESHOLD=0.25           # Reshuffle at 25% cards remaining
VITE_STORAGE_SESSION_KEY=blackjack_session
VITE_STORAGE_DECK_KEY=blackjack_deck
VITE_STORAGE_CURRENT_GAME_KEY=blackjack_currentGame
```

## Build & Deploy

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview

# Output in dist/ directory - ready for deployment
```

## Git Workflow

**Branch**: `001-blackjack-game` (feature branch from `master`)

```bash
# Work on your task
git checkout 001-blackjack-game
git commit -m "feat: implement T010 cardService"

# Push changes
git push origin 001-blackjack-game
```

## Code Quality Standards

- **ESLint**: Enforce consistent code style
- **Prettier**: Automatic code formatting
- **Test Coverage**: 80%+ services, 70%+ components
- **No skipped tests**: All tests must run and pass

Run quality checks before commit:

```bash
npm run lint && npm run test
```

## Performance Targets

- Shuffle: < 50ms
- Hit action: < 100ms
- Phase transition: < 100ms
- 50+ consecutive hands without degradation

## Troubleshooting

### Vite dev server won't start
```bash
# Clear cache and reinstall
rm -r node_modules dist .vite
npm install
npm run dev
```

### Tests not finding modules
```bash
# Verify vitest.setup.js exists and debug
npm run test -- --reporter=verbose
```

### localStorage not persisting
- Check browser developer tools (F12) → Storage → localStorage
- Clear storage: `localStorage.clear()`
- Verify environment variables in `.env`

## Contributing

1. Follow TDD: write tests first
2. Commit frequently with clear messages
3. Run `npm run lint && npm run test` before pushing
4. Update documentation for feature changes
5. Keep components small and focused

## Documentation References

- [Feature Specification](../specs/001-blackjack-game/spec.md) - Requirements and acceptance criteria
- [Implementation Plan](../specs/001-blackjack-game/plan.md) - Architecture decisions
- [Data Model](../specs/001-blackjack-game/data-model.md) - Entity and state definitions
- [Service Contracts](../specs/001-blackjack-game/contracts/service-contracts.md) - Game logic interfaces
- [React Contracts](../specs/001-blackjack-game/contracts/react-contracts.md) - Hook and component contracts
- [Test Plan](../specs/001-blackjack-game/test-plan.md) - 130+ test case specifications

## License

This project is part of the Spec-Kit methodology exploration.

---

**Status**: Phase 1 ✅ COMPLETE | Phases 2-6 Ready for Implementation

Last Updated: February 14, 2026
