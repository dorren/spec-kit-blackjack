# Task Execution Checklist

**Project**: Blackjack Card Game  
**Feature**: 001-blackjack-game  
**Last Updated**: February 14, 2026  
**Total Tasks**: 93  

---

## How to Use This Checklist

1. **Daily Standup**: Review "In Progress" and "Queued" sections
2. **Task Tracking**: Check box [x] when task is **completely finished**
3. **Progress Update**: Update status after task review/testing
4. **Git Commit**: Create commit message with task ID when committing
5. **Blockers**: Mark blocked tasks with note explaining dependency

**Commit Format**: `feat(T###): task description`  
Example: `feat(T010): write cardService contract tests`

---

## Phase 1: Setup (COMPLETE ✅)

### Phase 1 Checkpoint
- [x] **T001** - Create React project with Vite
- [x] **T002** - Install dependencies (React 18, Vite, Vitest, Testing Library)
- [x] **T003** - Initialize git and .gitignore
- [x] **T004** - Configure Vitest (vite.config.js, vitest.setup.js)
- [x] **T005** - Create directory structure
- [x] **T006** - Setup ESLint and Prettier
- [x] **T007** - Create src/index.jsx and index.html
- [x] **T008** - Create src/App.jsx placeholder
- [x] **T009** - Configure environment variables (.env)

**Status**: ✅ 9/9 COMPLETE | Build: ✅ PASS | Tests: ✅ PASS

---

## Phase 2: Foundational Services (IN PROGRESS 🔄)

### cardService (T010-T012)

- [ ] **T010** 🔄 IN PROGRESS - Write cardService contract tests
  - File: `tests/unit/cardService.test.js`
  - Tests: 5+ for createCard(), 3+ for createDeck()
  - Description:
    - `createCard creates Card with correct suit`
    - `createCard assigns correct value for face cards`
    - `createCard assigns value 1 for Ace`
    - `createCard generates unique ID`
    - `createDeck creates exactly 52 cards`
    - `createDeck creates unique cards`
    - `createDeck sets initialSize=52, threshold=13`
  - Note: Tests should fail (Red phase)
  - [ ] Test file created
  - [ ] 8+ test cases written
  - [ ] Tests fail as expected (Red ✅)
  - [ ] Ready for implementation
  - [ ] **Commit**: `feat(T010): write cardService contract tests`

- [ ] **T011** - Write cardService createDeck() tests
  - Already included in T010
  - Skip or consolidate with T010

- [ ] **T012** - Implement cardService
  - File: `src/services/cardService.js`
  - Functions:
    - `createCard(suit, rank)` → Card object
    - `createDeck()` → Deck object with 52 cards
  - Implementation notes:
    - Ace = value 1 (converted to 11 during hand calculation)
    - Face cards = value 10
    - Number cards = face value
    - Card ID format: `${suit[0]}-${rank}` (e.g., 'H-A', 'C-K')
  - [ ] Function `createCard()` implemented
  - [ ] Function `createDeck()` implemented
  - [ ] All T010-T011 tests passing (Green ✅)
  - [ ] Code refactored and clean
  - [ ] **Commit**: `feat(T012): implement cardService with createCard and createDeck`

### deckService (T013-T016)

- [ ] **T013** - Write deckService.shuffle() tests
  - File: `tests/unit/deckService.test.js`
  - Tests: 3+ cases for shuffle
  - Description:
    - `shuffle maintains all 52 cards`
    - `shuffle produces different order`
    - `shuffle handles already-shuffled deck`

- [ ] **T014** - Write deckService.dealCard() tests
  - Tests: 3+ cases
  - Description:
    - `dealCard removes card from deck`
    - `dealCard returns a Card object`
    - `dealCard throws error when empty`

- [ ] **T015** - Write deckService.needsReshuffle() tests
  - Tests: 3+ cases
  - Description:
    - `needsReshuffle returns false when >13 cards`
    - `needsReshuffle returns true when ≤13 cards`
    - `needsReshuffle at exactly 25% threshold`

- [ ] **T016** - Implement deckService
  - File: `src/services/deckService.js`
  - Functions:
    - `shuffle(deck)` → Fisher-Yates algorithm
    - `dealCard(deck)` → Remove and return top card
    - `needsReshuffle(deck)` → Boolean (remaining ≤ threshold)
  - [ ] All T013-T015 tests passing (Green ✅)
  - [ ] **Commit**: `feat(T016): implement deckService shuffle, deal, reshuffle`

### handService (T017-T020)

- [ ] **T017** - Write handService.calculateHandValue() tests
  - File: `tests/unit/handService.test.js`
  - Tests: 8+ cases covering:
    - Simple hands (number cards, face cards)
    - Single Ace handling (11 when beneficial, 1 when needed)
    - Multiple Aces (at most one as 11)
    - Edge cases (empty hand, 5-card hand)
  - Critical test cases:
    - [x] = [5, 7] → 12
    - [K, 5] → 15
    - [A, 5] → 16 (Ace as 11)
    - [A, K, 5] → 16 (Ace as 1)
    - [A, A, 9] → 21 (one Ace as 11, one as 1)

- [ ] **T018** - Write handService.isBlackjack() tests
  - Tests: 4+ cases
  - Description:
    - `isBlackjack for Ace + 10-value card`
    - `isBlackjack false for 21 with 3+ cards`
    - `isBlackjack false for <=20`
    - `isBlackjack handles Ace in any position`

- [ ] **T019** - Write handService.isBust() tests
  - Tests: 3+ cases
  - Description:
    - `isBust returns true for >21`
    - `isBust returns false for ≤21`

- [ ] **T020** - Implement handService
  - File: `src/services/handService.js`
  - Functions:
    - `calculateHandValue(cards)` → Number (Ace logic critical)
    - `isBlackjack(cards)` → Boolean (exactly 2 cards, value 21)
    - `isBust(cards)` → Boolean (value > 21)
  - [ ] All T017-T019 tests passing (Green ✅)
  - [ ] Ace handling tested thoroughly (10+ edge cases)
  - [ ] **Commit**: `feat(T020): implement handService value calc, blackjack, bust`

### gameRulesService (T021-T024)

- [ ] **T021** - Write gameRulesService.determineWinner() tests
  - File: `tests/unit/gameRulesService.test.js`
  - Tests: 7+ cases
  - Scenarios: player bust, dealer bust, player higher, dealer higher, push, blackjack
  - Expected results: 'playerBust', 'dealerBust', 'playerWin', 'dealerWin', 'push', 'playerBlackjack'

- [ ] **T022** - Write gameRulesService.calculatePayout() tests
  - Tests: 6+ cases
  - Scenarios: loss (-1), win (+1), blackjack (+1.5x), push (0), busts
  - Expected: Returns correct bet multiplier

- [ ] **T023** - Write gameRulesService.shouldDealerHit() tests
  - Tests: 3+ cases
  - Scenarios: <17, ≥17, soft 17

- [ ] **T024** - Implement gameRulesService
  - File: `src/services/gameRulesService.js`
  - Functions:
    - `determineWinner(playerValue, dealerValue, playerBust, dealerBust, playerBlackjack)` → Result string
    - `calculatePayout(bet, result, isBlackjack)` → Payout amount
    - `shouldDealerHit(handValue)` → Boolean (hit on <17)
  - Payout rules:
    - Loss: -bet
    - Regular win: +bet (1:1)
    - Blackjack win: +1.5×bet (2.5:1 total return)
    - Push: 0
  - [ ] All T021-T023 tests passing (Green ✅)
  - [ ] **Commit**: `feat(T024): implement gameRulesService winner and payout logic`

### Storage & Utilities (T025-T028)

- [ ] **T025** - Write storageService tests
  - File: `tests/unit/storageService.test.js`
  - Tests: 6+ cases
  - Functions: save, load, delete, edge cases

- [ ] **T026** - Implement storageService
  - File: `src/services/storageService.js`
  - Functions:
    - `saveSession(id, data)` → Save to localStorage
    - `loadSession(id)` → Load from localStorage
    - `deleteSession(id)` → Remove from localStorage
  - [ ] All T025 tests passing (Green ✅)
  - [ ] **Commit**: `feat(T026): implement storageService for localStorage persistence`

- [ ] **T027** - Create constants
  - File: `src/utils/constants.js`
  - Constants:
    - `SUITS` = ['Hearts', 'Diamonds', 'Clubs', 'Spades']
    - `RANKS` = ['Ace', '2', ..., '10', 'Jack', 'Queen', 'King']
    - `CARD_VALUES` = {Ace: 1, 2-9: face, face: 10}
    - `INITIAL_BANKROLL` = 1000
    - `RESHUFFLE_THRESHOLD` = 13 (25% of 52)
    - `PAYOUTS` = {loss: -1, win: 1, blackjack: 1.5, push: 0}
  - [ ] **Commit**: `feat(T027): create game constants`

- [ ] **T028** - Create validators
  - File: `src/utils/validators.js`
  - Functions:
    - `isValidBet(amount, bankroll)` → Boolean
    - `isValidAction(phase, action)` → Boolean
    - `isValidCard(card)` → Boolean
  - [ ] **Commit**: `feat(T028): create input validators`

### Phase 2 Checkpoint ✅

- [ ] **All unit tests passing**: 50+ tests, 0 failures
- [ ] **Coverage verification**: 100% services
- [ ] **Build verification**: `npm run build` successful
- [ ] **ESLint clean**: `npm run lint` passes
- [ ] **Git clean**: All changes committed
- [ ] **Ready for Phase 3**: Services fully functional and tested

**Status**: 🔄 IN PROGRESS | Remaining: 18 tasks

---

## Phase 3: User Story 1 - Play Single Hand (QUEUED ⏳)

### Game State Hook (T029-T035)

- [ ] **T029** - Write useGameState contract tests
  - File: `tests/contract/useGameState.test.js`
  - Tests: 8+ cases for state shape and actions

- [ ] **T030** - Implement useGameState hook
  - File: `src/hooks/useGameState.js`
  - State properties: bankroll, games, statistics, currentGame, deck, gamePhase, errorMessage

- [ ] **T031** - Implement placeBet() action
  - Validates bet, deducts from bankroll, creates game, deals 2 cards

- [ ] **T032** - Implement hit() action
  - Adds card to player hand, auto-stands if bust

- [ ] **T033** - Implement stand() action
  - Ends player turn, triggers dealer auto-play, determines winner

- [ ] **T034** - Implement newHand() action
  - Resets to betting phase, archives game, checks reshuffle

- [ ] **T035** - Write game flow integration tests
  - File: `tests/integration/gameFlow.test.js`
  - Scenarios: normal win, blackjack, bust, push, dealer bust

### Core UI Components (T036-T047)

- [ ] **T036** - Write Game component tests
- [ ] **T037** - Implement Game component (conditional rendering)
- [ ] **T038** - Write Card component tests
- [ ] **T039** - Implement Card component (display suit/rank/value)
- [ ] **T040** - Write Hand component tests
- [ ] **T041** - Implement Hand component (render cards + total)
- [ ] **T042** - Write GameTable component tests
- [ ] **T043** - Implement GameTable component (dealer + player hands)
- [ ] **T044** - Write Controls component tests
- [ ] **T045** - Implement Controls component (Hit/Stand buttons)
- [ ] **T046** - Write GameResult component tests
- [ ] **T047** - Implement GameResult component (outcome message)

### Styling (T048-T050)

- [ ] **T048** - Create Game.css (layout, spacing)
- [ ] **T049** - Create Card.css (card styling, hidden state)
- [ ] **T050** - Add deal animation (CSS transitions)

**Status**: ⏳ QUEUED | Prerequisite: Phase 2 Complete

---

## Phase 4: User Story 2 - Betting System (QUEUED ⏳)

- [ ] **T051** - Write BettingPhase tests (5+ cases)
- [ ] **T052** - Implement BettingPhase component
- [ ] **T053** - Write Bankroll tests
- [ ] **T054** - Implement Bankroll component
- [ ] **T055** - Write betting flow integration tests
- [ ] **T056** - Update useGameState for bet amount
- [ ] **T057** - Render BettingPhase during betting
- [ ] **T058** - Render Bankroll always visible
- [ ] **T059** - Implement payout calculation (1:1, 1.5:1)
- [ ] **T060** - Add bankroll validation (prevent betting at 0)
- [ ] **T061** - Create BettingPhase.css
- [ ] **T062** - Create Bankroll.css
- [ ] **T063** - Add bet validator to validators.js

**Status**: ⏳ QUEUED | Prerequisite: Phase 3 Complete

---

## Phase 5: User Story 3 - Statistics (QUEUED ⏳)

- [ ] **T064** - Write Statistics component tests
- [ ] **T065** - Implement Statistics component
- [ ] **T066** - Update useGameState for stats tracking
- [ ] **T067** - Write statistics integration tests
- [ ] **T068** - Load session from localStorage on init
- [ ] **T069** - Save session to localStorage after each hand
- [ ] **T070** - Add restartSession() action
- [ ] **T071** - Create Statistics.css
- [ ] **T072** - Add stats display toggle

**Status**: ⏳ QUEUED | Prerequisite: Phase 3-4 Complete

---

## Phase 6: Polish & Optimization (QUEUED ⏳)

### Error Handling (T073-T076)

- [ ] **T073** - Add error boundary to Game component
- [ ] **T074** - Implement error message display in useGameState
- [ ] **T075** - Test edge cases (bankroll=0, hit on 21, etc.)
- [ ] **T076** - Write error handling integration tests

### Documentation (T077-T080)

- [ ] **T077** - Add JSDoc comments to services
- [ ] **T078** - Add inline comments to complex logic
- [ ] **T079** - Create src/README.md
- [ ] **T080** - Create DEVELOPMENT.md

### Performance (T081-T083)

- [ ] **T081** - Audit React re-renders (memoization)
- [ ] **T082** - Test performance (<50ms shuffle, <100ms hit)
- [ ] **T083** - Optimize localStorage calls

### Accessibility (T084-T086)

- [ ] **T084** - Add ARIA labels to buttons
- [ ] **T085** - Ensure keyboard navigation works
- [ ] **T086** - Test responsive design (mobile/tablet/desktop)

### Testing (T087-T089)

- [ ] **T087** - Achieve 80%+ service coverage
- [ ] **T088** - Achieve 70%+ component coverage
- [ ] **T089** - Run full integration test suite (20+ scenarios)

### Deployment (T090-T093)

- [ ] **T090** - Create production build (`npm run build`)
- [ ] **T091** - Test production build (`npm run preview`)
- [ ] **T092** - Create .github/DEPLOYMENT.md
- [ ] **T093** - Final commit and tag (v1.0.0-MVP)

**Status**: ⏳ QUEUED | Prerequisite: Phases 1-5 Complete

---

## Progress Summary

```
Phase 1 (Setup):              ████████████████████ 100% (9/9)  ✅ COMPLETE
Phase 2 (Services):           ░░░░░░░░░░░░░░░░░░░░   0% (0/19)  🔄 IN PROGRESS
Phase 3 (US1):                ░░░░░░░░░░░░░░░░░░░░   0% (0/22)  ⏳ QUEUED
Phase 4 (US2):                ░░░░░░░░░░░░░░░░░░░░   0% (0/13)  ⏳ QUEUED
Phase 5 (US3):                ░░░░░░░░░░░░░░░░░░░░   0% (0/9)   ⏳ QUEUED
Phase 6 (Polish):             ░░░░░░░░░░░░░░░░░░░░   0% (0/21)  ⏳ QUEUED
────────────────────────────────────────────
TOTAL:                        ████░░░░░░░░░░░░░░░░  16% (9/93) 🔄 IN PROGRESS
```

---

## Daily Standup Template

```
Date: ___________
Phase: _________

Completed Yesterday:
- [ ] Task ID: ___________

Working Today:
- [ ] Task ID: ___________

Blockers:
- [ ] (None / Describe)

Next Steps:
- [ ] Task ID: ___________
```

---

## Commit Message Format

For each completed task, create a commit with format:

```
feat(T###): description

Optional longer description: 
- What was implemented
- Files changed
- Tests added
```

Example:
```
feat(T012): implement cardService with createCard and createDeck

- Implemented createCard() for card creation
- Implemented createDeck() for 52-card deck generation  
- All 8 unit tests passing
- Updated: src/services/cardService.js
- Tests: tests/unit/cardService.test.js
```

---

**Generated**: February 14, 2026  
**Last Updated**: February 14, 2026  
**Next Review**: Daily before starting work
