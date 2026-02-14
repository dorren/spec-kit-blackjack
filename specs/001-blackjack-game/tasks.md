---
description: "Implementation task breakdown for blackjack card game"
---

# Tasks: Blackjack Card Game

**Input**: Design documents from `/specs/001-blackjack-game/`  
**Prerequisites**: plan.md (✅), spec.md (✅), research.md (✅), data-model.md (✅), contracts/ (✅)

**Organization**: Tasks grouped by user story to enable independent implementation and testing of each story. Follow Test-Driven Development: write test first (Red), implement (Green), refactor (Refactor).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on other incomplete tasks)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in all descriptions
- Tests MUST be created before implementation code

## Path Conventions

Single project structure:
```
src/
├── components/
├── hooks/
├── services/
├── utils/
└── types/

tests/
├── unit/        # Service tests
├── integration/ # Game flow tests
└── contract/    # Hook and component contract tests
```

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and configuration

- [ ] T001 Create React project with Vite in `blackjack-game/` directory
- [ ] T002 [P] Install dependencies: React 18.x, Vite, Vitest, Testing Library in `package.json`
- [ ] T003 [P] Initialize git repository and create `.gitignore` for Node projects
- [ ] T004 [P] Configure Vitest in `vite.config.js` with React plugin and testing setup
- [ ] T005 [P] Create project directory structure: `src/{components,hooks,services,utils,types}`, `tests/{unit,integration,contract}`, `public/`
- [ ] T006 [P] Setup ESLint configuration in `.eslintrc` and Prettier in `.prettierrc`
- [ ] T007 Create `src/index.jsx` entry point and `public/index.html` with root div
- [ ] T008 Create `src/App.jsx` root component (placeholder for now)
- [ ] T009 Configure environment variables in `.env` (localStorage keys, initial bankroll)

**Checkpoint**: Project initialized, can run `npm run dev` and `npm run test`

---

## Phase 2: Foundational (Game Logic Services)

**Purpose**: Core infrastructure shared by all user stories. NO UI YET.

**⚠️ CRITICAL**: Complete this phase before any user story work begins. All tasks here are unit tests + implementations.

### Card and Deck Services

- [ ] T010 [P] Write contract tests for `cardService.createCard()` in `tests/contract/cardService.test.js` (5+ test cases)
- [ ] T011 [P] Write contract tests for `cardService.createDeck()` in `tests/contract/cardService.test.js` (3+ test cases)
- [ ] T012 [P] Implement `src/services/cardService.js` with `createCard(suit, rank)` and `createDeck()` functions
- [ ] T013 [P] Write contract tests for `deckService.shuffle()` in `tests/contract/deckService.test.js` (3+ test cases)
- [ ] T014 [P] Write contract tests for `deckService.dealCard()` in `tests/contract/deckService.test.js` (3+ test cases)
- [ ] T015 [P] Write contract tests for `deckService.needsReshuffle()` in `tests/contract/deckService.test.js` (3+ test cases)
- [ ] T016 [P] Implement `src/services/deckService.js` with `shuffle(deck)`, `dealCard(deck)`, `needsReshuffle(deck)` functions
  
### Hand Value Calculation Service

- [ ] T017 [P] Write contract tests for `handService.calculateHandValue()` in `tests/contract/handService.test.js` (8+ test cases: simple hands, Aces, multiple Aces, busts)
- [ ] T018 [P] Write contract tests for `handService.isBlackjack()` in `tests/contract/handService.test.js` (4+ test cases)
- [ ] T019 [P] Write contract tests for `handService.isBust()` in `tests/contract/handService.test.js` (3+ test cases)
- [ ] T020 [P] Implement `src/services/handService.js` with `calculateHandValue(cards)`, `isBlackjack(cards)`, `isBust(cards)` functions
  
### Game Rules Service

- [ ] T021 [P] Write contract tests for `gameRulesService.determineWinner()` in `tests/contract/gameRulesService.test.js` (7+ test cases: playerBust, dealerBust, playerWin, dealerWin, push)
- [ ] T022 [P] Write contract tests for `gameRulesService.calculatePayout()` in `tests/contract/gameRulesService.test.js` (6+ test cases: loss, regular win, blackjack, push)
- [ ] T023 [P] Write contract tests for `gameRulesService.shouldDealerHit()` in `tests/contract/gameRulesService.test.js` (3+ test cases)
- [ ] T024 [P] Implement `src/services/gameRulesService.js` with `determineWinner()`, `calculatePayout()`, `shouldDealerHit()` functions

### Storage and Utilities

- [ ] T025 [P] Write contract tests for `storageService` in `tests/contract/storageService.test.js` (3+ test cases: save, load, delete)
- [ ] T026 [P] Implement `src/services/storageService.js` with `saveSession(id, data)`, `loadSession(id)`, `deleteSession(id)` functions wrapping localStorage
- [ ] T027 [P] Create `src/utils/constants.js` with game constants: SUITS, RANKS, CARD_VALUES, INITIAL_BANKROLL, RESHUFFLED_THRESHOLD, PAYOUTS
- [ ] T028 [P] Create `src/utils/validators.js` with validation functions: `isValidBet(amount, bankroll)`, `isValidAction(phase, action)`, `isValidCard(card)`

**Checkpoint**: All game logic tested and working independently. Services ready for React integration.

---

## Phase 3: User Story 1 - Play a Single Hand (Priority: P1) 🎯 MVP

**Goal**: Enable a complete game loop from deal to outcome. Player receives 2 cards, can hit/stand, dealer plays automatically, winner determined.

**Independent Test**: Deal game → Player hits once → Player stands → Dealer completes → Winner shown → Verify correct outcome for known card sequences

### Game State and Logic Hook

- [ ] T029 Write contract tests for `useGameState` hook in `tests/contract/useGameState.test.js` (8+ tests: state shape, initial state, placeBet, hit, stand, newHand)
- [ ] T030 Implement `src/hooks/useGameState.js` custom hook managing: bankroll, gamePhase, currentGame, deck, statistics
- [ ] T031 Implement `useGameState` actions: `placeBet(amount)` transitions to dealing
- [ ] T032 Implement `useGameState` actions: `hit()` adds card to player hand, auto-stands if bust
- [ ] T033 Implement `useGameState` actions: `stand()` transitions to dealer turn, dealer auto-plays
- [ ] T034 Implement `useGameState` actions: `newHand()` resets to betting phase, archives completed game
- [ ] T035 Write integration tests for game flow in `tests/integration/gameFlow.test.js` (5+ scenarios: normal win, bust, blackjack, push, dealer bust)

### Core UI Components

- [ ] T036 [P] Write contract tests for `Game` component in `tests/contract/Game.test.js` (render tests for each phase)
- [ ] T037 [P] Implement `src/components/Game.jsx` root component with conditional rendering per phase
- [ ] T038 [P] Write contract tests for `Card` component in `tests/contract/Card.test.js` (render with suit/rank, hidden card)
- [ ] T039 [P] Implement `src/components/Card.jsx` displaying card suit, rank, value (with hidden state)
- [ ] T040 [P] Write contract tests for `Hand` component in `tests/contract/Hand.test.js` (render cards, show total value)
- [ ] T041 [P] Implement `src/components/Hand.jsx` displaying array of cards and calculated hand value
- [ ] T042 [P] Write contract tests for `GameTable` component in `tests/contract/GameTable.test.js` (dealer/player hands visible, hidden card when needed)
- [ ] T043 [P] Implement `src/components/GameTable.jsx` displaying dealer hand (with hidden 2nd card) and player hand

### Player Action Components

- [ ] T044 [P] Write contract tests for `Controls` component in `tests/contract/Controls.test.js` (render Hit/Stand buttons, call callbacks)
- [ ] T045 [P] Implement `src/components/Controls.jsx` with Hit and Stand buttons calling `onHit()` and `onStand()`
- [ ] T046 [P] Write contract tests for `GameResult` component in `tests/contract/GameResult.test.js` (display win/loss/push/bust messages)
- [ ] T047 [P] Implement `src/components/GameResult.jsx` displaying game outcome (e.g., "Player Wins with 20", "Blackjack!", "Bust!")

### Styling and Polish for Story 1

- [ ] T048 Create `src/components/Game.css` with layout for game table, dealer/player hands, controls area
- [ ] T049 Create `src/components/Card.css` with card styling and hidden card appearance
- [ ] T050 Add deal animation: cards fade in with slight delay (CSS transition or React animation)

**Checkpoint**: Can play a complete hand from deal to result. User Story 1 is fully functional and independently testable.

---

## Phase 4: User Story 2 - Betting System (Priority: P2)

**Goal**: Add monetary stakes to the game. Players place bets before dealing, receive payouts based on outcome (1:1 for win, 1.5:1 for blackjack).

**Independent Test**: Start session with 1000 chips → Place 50 chip bet → Win hand → Verify bankroll = 1050 (1000 - 50 + 100)

### Betting UI Component

- [ ] T051 [P] Write contract tests for `BettingPhase` component in `tests/contract/BettingPhase.test.js` (render input, preset buttons, validation, call onBet)
- [ ] T052 [P] Implement `src/components/BettingPhase.jsx` with: input field, preset bet buttons (25, 50, 100), Place Bet button (disabled if invalid), error messages
- [ ] T053 [P] Write contract tests for `Bankroll` component in `tests/contract/Bankroll.test.js` (display current balance)
- [ ] T054 [P] Implement `src/components/Bankroll.jsx` displaying current chip balance prominent on screen

### Betting Logic Integration

- [ ] T055 Write integration tests for betting flow in `tests/integration/betting.test.js` (5+ scenarios: valid bet, over-bet, zero bet, bankroll update after win/loss/push)
- [ ] T056 Update `useGameState` to track `selectedBetAmount` during betting phase
- [ ] T057 Update Game component to render `<BettingPhase>` when `gamePhase === 'betting'`
- [ ] T058 Update Game component to render `<Bankroll>` always visible, update on each hand completion
- [ ] T059 Implement payout calculation in game flow: multiply winnings by 1.5 if blackjack, 1.0 if regular win, -1.0 if loss, 0 if push
- [ ] T060 Add bankroll validation: prevent betting if bankroll <= 0, show "Game Over" message with restart option

### Styling and Polish for Story 2

- [ ] T061 Create `src/components/BettingPhase.css` with input styling, preset button layout
- [ ] T062 Create `src/components/Bankroll.css` with prominent bankroll display (top-right corner)
- [ ] T063 Add bet validator to `src/utils/validators.js`: `isValidBet(amount, bankroll)` checks amount > 0 and <= bankroll

**Checkpoint**: Complete betting system integrated. Users risk real chips and receive payouts. User Story 2 fully functional.

---

## Phase 5: User Story 3 - Game Statistics (Priority: P3)

**Goal**: Track and display gameplay metrics across multiple hands: hands played, wins/losses/pushes, net profit/loss, win rate percentage.

**Independent Test**: Play 20 hands with known outcome sequence (8 wins, 10 losses, 2 pushes) → View stats → Verify: handsPlayed=20, wins=8, losses=10, pushes=2, winRate=40%

### Statistics Component

- [ ] T064 [P] Write contract tests for `Statistics` component in `tests/contract/Statistics.test.js` (render stats table with all metrics)
- [ ] T065 [P] Implement `src/components/Statistics.jsx` displaying table: Hands Played, Wins, Losses, Pushes, Win Rate %, Total Winnings

### Statistics Tracking Integration

- [ ] T066 Update `useGameState` to update statistics after each completed hand:
  - Increment `handsPlayed`
  - Increment `wins` if result is 'playerWin' or 'playerBlackjack'
  - Increment `losses` if result is 'dealerWin' or 'playerBust'
  - Increment `pushes` if result is 'push'
  - Add payout to `totalWinnings`
  - Calculate `winRate = wins / handsPlayed`
  - Calculate `averageBet = sum of all bets / handsPlayed`

- [ ] T067 Write integration tests for statistics tracking in `tests/integration/statistics.test.js` (10+ scenarios covering all outcomes)

### Persistence Integration

- [ ] T068 Update `useGameState` to load session from localStorage on init (if exists)
- [ ] T069 Update `useGameState` to save session to localStorage after each hand completes
- [ ] T070 Add `restartSession(initialBankroll)` method to clear all data and start fresh

### Styling and Polish for Story 3

- [ ] T071 Create `src/components/Statistics.css` with table styling, percentage formatting
- [ ] T072 Add statistics display toggle (button to show/hide stats modal or sidebar)

**Checkpoint**: Statistics fully tracked and persisted. User can see performance metrics across sessions. User Story 3 fully functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final refinements, error handling, documentation, optimization

### Error Handling and Validation

- [ ] T073 Add error boundary to Game component to catch rendering errors
- [ ] T074 Implement error message display in `useGameState` for: invalid bets, deck errors, state corruption
- [ ] T075 Test edge cases: bankroll = 0, trying to hit with hand value = 21, invalid phase transitions
- [ ] T076 Write comprehensive error handling tests in `tests/integration/errors.test.js`

### Code Quality and Documentation

- [ ] T077 Add JSDoc comments to all service functions explaining parameters, return values, examples
- [ ] T078 Add inline comments to complex logic: hand value calculation, winner determination, state transitions
- [ ] T079 Create `src/README.md` documenting project structure, key files, development tips
- [ ] T080 Create `DEVELOPMENT.md` with troubleshooting guide from quickstart.md

### Performance Optimization

- [ ] T081 Audit React re-renders: ensure Card, Hand components don't re-render unnecessarily (use React.memo if needed)
- [ ] T082 Test game performance: measure time for shuffle (<50ms), hit (<100ms), all actions <100ms
- [ ] T083 Optimize localStorage calls: batch reads/writes, don't save on every state update

### Accessibility and UX

- [ ] T084 Add ARIA labels to buttons: "Hit button", "Stand button", "Place Bet button"
- [ ] T085 Ensure keyboard navigation works: Tab through controls, Enter to confirm action
- [ ] T086 Test responsive design: game works on mobile, tablet, desktop

### Testing Completeness

- [ ] T087 Achieve 80%+ code coverage for service layer (all services fully tested)
- [ ] T088 Achieve 70%+ code coverage for React components (interactions tested)
- [ ] T089 Run full integration test suite: 20+ game scenarios with different initial states

### Final Integration and Deployment

- [ ] T090 Create production build with `npm run build`
- [ ] T091 Test production build locally: `npm run preview`
- [ ] T092 Create `.github/DEPLOYMENT.md` with build and deployment instructions
- [ ] T093 Final commit and tag: v1.0.0-MVP with summary of implemented features

**Checkpoint**: MVP complete, fully tested, documented, and deployable. All 3 user stories working together seamlessly.

---

## Dependencies and Execution Order

### Critical Path (Blocking Series)
```
Phase 1 Setup
    ↓
Phase 2 Foundational Services (T010-T028)
    ↓
Phase 3 US1 (T029-T050) ← Must complete before Phase 4
    ↓
Phase 4 US2 (T051-T072) ← Depends on Phase 3
    ↓
Phase 5 US3 (T064-T072) ← Can start after Phase 3, completes with Phase 4
    ↓
Phase 6 Polish (T073-T093)
```

### Parallelization
Within Phase 2, all service pairs can be developed in parallel:
- T010-T012: cardService (independently testable)
- T013-T016: deckService (independently testable)  
- T017-T020: handService (independently testable)
- T021-T024: gameRulesService (independently testable)
- T025-T028: storageService + utilities (independently testable)

Within Phase 3, components can be developed in parallel (all depend on useGameState being done):
- T036-T037: Game component
- T038-T041: Hand/Card display components
- T042-T045: GameTable and Controls components
- T046-T047: GameResult component

### Phase Estimates

| Phase | Tasks | Est. Hours | Notes |
|-------|-------|-----------|-------|
| Phase 1 | T001-T009 | 2-3 | Setup, straightforward |
| Phase 2 | T010-T028 | 8-10 | Core logic, fully tested |
| Phase 3 | T029-T050 | 12-15 | MVP gameplay, most work |
| Phase 4 | T051-T063 | 6-8 | Betting integration |
| Phase 5 | T064-T072 | 4-6 | Stats and persistence |
| Phase 6 | T073-T093 | 6-8 | Polish and finalization |
| **TOTAL** | **93 tasks** | **38-50 hours** | MVP ready |

---

## Testing Strategy Summary

**Unit Tests** (Services only, no React):
- cardService: 8 tests
- deckService: 9 tests
- handService: 15+ tests (Ace combinations critical)
- gameRulesService: 16+ tests
- storageService: 6 tests
- **Total Unit**: 50+ tests, 100% coverage target

**Integration Tests** (Game flows):
- gameFlow.test.js: 5+ scenarios
- betting.test.js: 5+ scenarios
- statistics.test.js: 10+ scenarios
- errors.test.js: 5+ scenarios
- **Total Integration**: 25+ tests

**Contract Tests** (Component/Hook interfaces):
- useGameState: 8+ tests
- Components: 6+ tests each × 8 components = 48+ tests
- **Total Contracts**: 56+ tests

**Total Test Suite**: 130+ tests, run with `npm run test`

---

## Success Criteria per Phase

### Phase 3 (US1) Complete
- ✅ Can play 10 consecutive hands without error
- ✅ Hand values calculated correctly for all card combinations
- ✅ Winner determination correct 100% of the time
- ✅ Blackjack detected correctly
- ✅ Bust detected correctly
- ✅ Deck shuffles between hands
- ✅ Reshuffle triggers at 25% remaining

### Phase 4 (US2) Complete
- ✅ Bankroll reduces by bet on hand start
- ✅ Bankroll increases correctly on win (1:1)
- ✅ Bankroll increases correctly on blackjack (1.5:1)
- ✅ Bankroll unchanged on push
- ✅ Bankroll reduces on loss
- ✅ Cannot bet more than bankroll
- ✅ Game ends when bankroll = 0

### Phase 5 (US3) Complete
- ✅ Statistics update after each hand
- ✅ Win rate calculated correctly
- ✅ Total winnings correct
- ✅ Session persists across page reloads
- ✅ Can restart with new bankroll

---

## How to Run Tasks

1. **Start with Phase 1**: `npm run dev` to verify project runs
2. **Phase 2**: Run tests continuously with `npm run test -- --watch`
   - Write test file for service (Red)
   - Implement service (Green)
   - Verify all tests pass
3. **Commit each completed task**: `git commit -m "feat: implement [task name]"`
4. **When stuck**: Run `npm run test -- --ui` to see test results in browser
5. **Before moving to next phase**: All tests for current phase must pass

---

## Notes

- **Red-Green-Refactor**: Always write tests first, expect them to fail, then implement
- **Commit frequency**: Commit after each task (T001, T002, etc.) with clear message
- **Branch**: Stay on `001-blackjack-game` branch throughout
- **Code review**: Each phase should be reviewed before moving to next
- **Test coverage**: Aim for 80%+ overall, 100% for services
