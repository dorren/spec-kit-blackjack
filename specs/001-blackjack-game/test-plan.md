# Test Plan: Blackjack Card Game

**Created**: 2026-02-14  
**Feature**: [001-blackjack-game](spec.md)  
**Total Test Cases**: 130+  
**Coverage Target**: 80%+ services, 70%+ components

This document outlines all test cases organized by test type and implementation phase. Tests are written first (Red), then implementation follows (Green), then refactored (Refactor).

---

## Test Organization

### Test Types

1. **Unit Tests** (50+ tests): Pure service logic, no React dependencies
2. **Integration Tests** (25+ tests): Game flow scenarios, cross-service interactions
3. **Contract Tests** (56+ tests): Hook state shape, component rendering and interactions

### Test Execution

```bash
# Run all tests with watch mode during development
npm run test -- --watch

# Run tests with UI (visual test runner)
npm run test -- --ui

# Run specific test file
npm run test cardService.test

# Run with coverage report
npm run test -- --coverage
```

---

## Phase 2: Unit Tests - Foundational Services

These tests are written **before** implementation (Red-Green-Refactor).

### cardService Tests (8 tests)

**File**: `tests/unit/cardService.test.js`  
**Task**: T010-T012

#### Test Suite: createCard()
1. ✅ `createCard creates Card with correct suit`
   - Input: `createCard('Hearts', 'Ace')`
   - Expected: `card.suit === 'Hearts'`

2. ✅ `createCard assigns correct rank`
   - Input: `createCard('Clubs', 'King')`
   - Expected: `card.rank === 'King'`

3. ✅ `createCard assigns correct value for face cards (2-9)`
   - Input: `createCard('Diamonds', '5')`
   - Expected: `card.value === 5`

4. ✅ `createCard assigns value 10 for 10, J, Q, K`
   - Input: `createCard('Spades', 'Queen')`
   - Expected: `card.value === 10`

5. ✅ `createCard assigns value 1 for Ace`
   - Input: `createCard('Hearts', 'Ace')`
   - Expected: `card.value === 1`

#### Test Suite: createDeck()
6. ✅ `createDeck creates exactly 52 cards`
   - Expected: `deck.cards.length === 52`

7. ✅ `createDeck creates one of each suit-rank combination (no duplicates)`
   - Expected: Unique set of 52 card IDs

8. ✅ `createDeck sets initialSize to 52 and threshold to 13`
   - Expected: `deck.initialSize === 52 && deck.reshuffleThreshold === 13`

---

### deckService Tests (9 tests)

**File**: `tests/unit/deckService.test.js`  
**Task**: T013-T016

#### Test Suite: shuffle()
1. ✅ `shuffle maintains all 52 cards after shuffle`
   - Expected: Card count before === after, all IDs preserved

2. ✅ `shuffle produces different order each time (probabilistically)`
   - Expected: `shuffle(deck1) !== shuffle(deck2)` (very high probability)

3. ✅ `shuffle handles already-shuffled deck`
   - Expected: Can shuffle multiple times without error

#### Test Suite: dealCard()
4. ✅ `dealCard removes card from deck`
   - Setup: `deck.cards.length = 52`
   - After: `dealCard()` → `deck.cards.length = 51`

5. ✅ `dealCard returns a Card object`
   - Expected: Returned value has `suit, rank, value, id` properties

6. ✅ `dealCard throws error when deck is empty`
   - Setup: `deck.cards = []`
   - Expected: `expect(() => dealCard(deck)).toThrow()`

#### Test Suite: needsReshuffle()
7. ✅ `needsReshuffle returns false when deck has >13 cards`
   - Setup: `deck.cards.length = 14`
   - Expected: `needsReshuffle(deck) === false`

8. ✅ `needsReshuffle returns true when deck has <=13 cards`
   - Setup: `deck.cards.length = 13`
   - Expected: `needsReshuffle(deck) === true`

9. ✅ `needsReshuffle returns true at exactly 25% threshold`
   - Expected: Verified at boundary (13 of 52)

---

### handService Tests (15+ tests)

**File**: `tests/unit/handService.test.js`  
**Task**: T017-T020

#### Test Suite: calculateHandValue()

**Simple Hands** (value calculation without Aces):
1. ✅ `calculateHandValue returns correct value for number cards`
   - Input: `[Card('5'), Card('7')]`
   - Expected: `12`

2. ✅ `calculateHandValue handles face cards (J, Q, K = 10)`
   - Input: `[Card('King'), Card('5')]`
   - Expected: `15`

3. ✅ `calculateHandValue sums multiple cards correctly`
   - Input: `[Card('3'), Card('4'), Card('6')]`
   - Expected: `13`

**Ace Handling** (critical logic):
4. ✅ `calculateHandValue treats single Ace as 11 when beneficial`
   - Input: `[Card('Ace'), Card('5')]` (Ace-5)
   - Expected: `16` (Ace counted as 11)

5. ✅ `calculateHandValue treats single Ace as 1 to avoid bust`
   - Input: `[Card('Ace'), Card('King'), Card('5')]` (Ace-King-5)
   - Expected: `16` (Ace counted as 1 to avoid 21+)

6. ✅ `calculateHandValue handles multiple Aces (at most one as 11)`
   - Input: `[Card('Ace'), Card('Ace'), Card('9')]`
   - Expected: `21` (one Ace=11, one Ace=1, 9)

7. ✅ `calculateHandValue handles Ace-Ace combinations`
   - Input: `[Card('Ace'), Card('Ace')]`
   - Expected: `12` (both as 1)

8. ✅ `calculateHandValue maximizes value under 21 with Aces`
   - Input: `[Card('Ace'), Card('Ace'), Card('Ace'), Card('8')]`
   - Expected: `21` (three Aces as 1, one as 11, 8)

**Edge Cases**:
9. ✅ `calculateHandValue returns 0 for empty hand`
   - Expected: `0` (defensive programming)

10. ✅ `calculateHandValue handles 5-card hand (21-point minimum)`
    - Input: `[Card('2'), Card('3'), Card('4'), Card('5'), Card('7')]`
    - Expected: `21`

#### Test Suite: isBlackjack()
11. ✅ `isBlackjack returns true for Ace + 10-value card`
    - Input: `[Card('Ace'), Card('King')]`
    - Expected: `true`

12. ✅ `isBlackjack returns false for 21 with 3+ cards`
    - Input: `[Card('7'), Card('7'), Card('7')]`
    - Expected: `false`

13. ✅ `isBlackjack returns false for 20 or less`
    - Input: `[Card('10'), Card('9')]`
    - Expected: `false`

14. ✅ `isBlackjack handles Ace in any position`
    - Input: `[Card('King'), Card('Ace')]`
    - Expected: `true`

#### Test Suite: isBust()
15. ✅ `isBust returns true for hand > 21`
    - Input: `[Card('10'), Card('10'), Card('5')]` (value=25)
    - Expected: `true`

16. ✅ `isBust returns false for hand <= 21`
    - Input: `[Card('10'), Card('10')]` (value=20)
    - Expected: `false`

---

### gameRulesService Tests (16+ tests)

**File**: `tests/unit/gameRulesService.test.js`  
**Task**: T021-T024

#### Test Suite: determineWinner()

**Player Bust Scenarios**:
1. ✅ `determineWinner returns 'playerBust' if player > 21`
    - Input: `playerValue=25, dealerValue=18, playerBust=true`
    - Expected: `'playerBust'`

**Dealer Bust Scenarios**:
2. ✅ `determineWinner returns 'dealerBust' if dealer > 21 and player <= 21`
    - Input: `playerValue=18, dealerValue=25, dealerBust=true`
    - Expected: `'dealerBust'` (maps to player win internally)

**Value Comparison**:
3. ✅ `determineWinner returns 'playerWin' if player closer to 21`
    - Input: `playerValue=20, dealerValue=18`
    - Expected: `'playerWin'`

4. ✅ `determineWinner returns 'dealerWin' if dealer closer to 21`
    - Input: `playerValue=17, dealerValue=20`
    - Expected: `'dealerWin'`

**Push (Tie)**:
5. ✅ `determineWinner returns 'push' if values equal`
    - Input: `playerValue=19, dealerValue=19`
    - Expected: `'push'`

**Blackjack Priority**:
6. ✅ `determineWinner handles playerBlackjack with priority`
    - Input: `playerValue=21 (2 cards), dealerValue=21 (3 cards)`
    - Expected: `'playerBlackjack'`

7. ✅ `determineWinner both blackjack = push`
    - Input: Both have 21 with 2 cards
    - Expected: `'push'`

#### Test Suite: calculatePayout()

**Loss**:
8. ✅ `calculatePayout returns -bet for loss`
    - Input: `calculatePayout(50, 'dealerWin', false)`
    - Expected: `-50`

**Regular Win** (1:1):
9. ✅ `calculatePayout returns +bet for regular win`
    - Input: `calculatePayout(50, 'playerWin', false)`
    - Expected: `+50`

**Blackjack Win** (1.5:1):
10. ✅ `calculatePayout returns +1.5*bet for blackjack`
    - Input: `calculatePayout(50, 'playerBlackjack', true)`
    - Expected: `+75`

**Push** (0):
11. ✅ `calculatePayout returns 0 for push`
    - Input: `calculatePayout(50, 'push', false)`
    - Expected: `0`

**Bust**:
12. ✅ `calculatePayout returns -bet for player bust`
    - Input: `calculatePayout(100, 'playerBust', false)`
    - Expected: `-100`

13. ✅ `calculatePayout returns +bet for dealer bust (player doesn't bust)`
    - Input: `calculatePayout(50, 'dealerBust', false)`
    - Expected: `+50`

#### Test Suite: shouldDealerHit()

14. ✅ `shouldDealerHit returns true for dealer value < 17`
    - Input: `handValue=16`
    - Expected: `true`

15. ✅ `shouldDealerHit returns false for dealer value >= 17`
    - Input: `handValue=17`
    - Expected: `false`

16. ✅ `shouldDealerHit handles soft 17 (Ace-6 = 17)`
    - Input: `[Card('Ace'), Card('6')]` → value=17
    - Expected: `false` (stand on 17, even soft)

---

### storageService Tests (6 tests)

**File**: `tests/unit/storageService.test.js`  
**Task**: T025-T026

#### Test Suite: save/load/delete
1. ✅ `storageService.saveSession stores session to localStorage`
    - Input: `saveSession('session-1', {...gameData})`
    - Expected: localStorage contains key with JSON data

2. ✅ `storageService.loadSession retrieves session from localStorage`
    - Input: `loadSession('session-1')`
    - Expected: Returns original gameData object

3. ✅ `storageService.loadSession returns null for missing session`
    - Input: `loadSession('nonexistent')`
    - Expected: `null`

4. ✅ `storageService.deleteSession removes session from localStorage`
    - Input: `deleteSession('session-1')`
    - Expected: localStorage no longer contains key

5. ✅ `storageService handles JSON serialization/deserialization`
    - Input: Complex nested game state
    - Expected: Data structures preserved (dates, arrays, objects)

6. ✅ `storageService handles edge case: empty session`
    - Input: Empty or minimal session object
    - Expected: Still saves/loads correctly

---

### validators Utility Tests (6 tests)

**File**: `tests/unit/validators.test.js`  
**Task**: T028

#### Test Suite: isValidBet()
1. ✅ `isValidBet returns true for valid bet`
    - Input: `isValidBet(50, 1000)` (50 is valid, bankroll is 1000)
    - Expected: `true`

2. ✅ `isValidBet returns false for zero or negative bet`
    - Input: `isValidBet(0, 1000)` or `isValidBet(-50, 1000)`
    - Expected: `false`

3. ✅ `isValidBet returns false for bet exceeding bankroll`
    - Input: `isValidBet(1500, 1000)`
    - Expected: `false`

4. ✅ `isValidBet returns false for non-integer bet`
    - Input: `isValidBet(50.5, 1000)`
    - Expected: `false`

#### Test Suite: isValidAction()
5. ✅ `isValidAction returns true for valid phase-action combo`
    - Input: `isValidAction('playerTurn', 'hit')`
    - Expected: `true`

6. ✅ `isValidAction returns false for invalid combo (e.g., hit during dealing)`
    - Input: `isValidAction('dealing', 'hit')`
    - Expected: `false`

#### Test Suite: isValidCard()
7. ✅ `isValidCard validates card structure`
    - Input: Valid Card object
    - Expected: `true`

---

**Unit Tests Subtotal: 50+ tests**

---

## Phase 3: Integration Tests - Game Flow

These tests verify cross-service game logic and state transitions.

### Game Flow Tests (5+ scenarios)

**File**: `tests/integration/gameFlow.test.js`  
**Task**: T035

#### Scenario 1: Normal Win
1. ✅ Player receives 2 cards (e.g., 10+9=19)
2. ✅ Dealer shows 1 visible card (e.g., 6)
3. ✅ Player stands
4. ✅ Dealer plays: has 16, hits, gets 5 (21 total)
5. ✅ Result: `playerWin` (19 vs 21 → actually dealer wins, test should verify correct logic)
   - **OR**: Player 20, Dealer busts
6. ✅ Bankroll updated correctly (+bet amount)

#### Scenario 2: Player Blackjack
1. ✅ Player dealt Ace + King (blackjack)
2. ✅ System detects blackjack immediately
3. ✅ Game ends (player doesn't act)
4. ✅ Payout calculated as 1.5x bet
5. ✅ Result: `playerBlackjack`

#### Scenario 3: Player Bust
1. ✅ Player receives 10 + 9
2. ✅ Player hits, receives 5 (24 total)
3. ✅ System detects bust
4. ✅ Game ends immediately
5. ✅ Result: `playerBust`
6. ✅ Bankroll reduced by bet amount

#### Scenario 4: Push (Tie)
1. ✅ Player hand: 18
2. ✅ Dealer hand: 18
3. ✅ Result: `push`
4. ✅ Bankroll unchanged

#### Scenario 5: Dealer Bust
1. ✅ Player hand: 16
2. ✅ Dealer shows 6, hits on 16, gets 10 (bust)
3. ✅ Result: `dealerBust` (player wins)
4. ✅ Payout: +bet amount

---

### Betting Flow Tests (5+ scenarios)

**File**: `tests/integration/betting.test.js`  
**Task**: T055

#### Scenario 1: Valid Bet
1. ✅ Bankroll: 1000
2. ✅ Player places bet: 50
3. ✅ Bankroll updated to 950
4. ✅ Game moves to dealing phase

#### Scenario 2: Bet Exceeds Bankroll
1. ✅ Bankroll: 100
2. ✅ Player tries bet: 150
3. ✅ System rejects: `errorMessage = "Bet exceeds bankroll"`
4. ✅ Game remains in betting phase

#### Scenario 3: Zero Bet
1. ✅ Player tries bet: 0
2. ✅ System rejects
3. ✅ Betting UI validates and disables "Place Bet" button

#### Scenario 4: Bankroll Update After Win
1. ✅ Bankroll before: 1000
2. ✅ Place bet: 50 → Bankroll = 950
3. ✅ Play hand, win (1:1 payout)
4. ✅ Payout: +50
5. ✅ Final bankroll: 1000

#### Scenario 5: Bankroll Update After Blackjack
1. ✅ Bankroll before: 1000
2. ✅ Place bet: 100 → Bankroll = 900
3. ✅ Play hand, get blackjack
4. ✅ Payout: +150 (1.5x)
5. ✅ Final bankroll: 1050

---

### Statistics Flow Tests (10+ scenarios)

**File**: `tests/integration/statistics.test.js`  
**Task**: T067

#### Scenario 1: Initialize Statistics
1. ✅ New session starts
2. ✅ Statistics initialized to: hands=0, wins=0, losses=0, pushes=0, winRate=0

#### Scenario 2: Track Win
1. ✅ Play hand, win
2. ✅ Statistics.wins incremented to 1
3. ✅ Statistics.handsPlayed incremented to 1
4. ✅ winRate calculated: 1/1 = 1.0

#### Scenario 3: Track Loss
1. ✅ Play hand, lose
2. ✅ Statistics.losses incremented
3. ✅ winRate remains accurate

#### Scenario 4: Track Push
1. ✅ Play hand, push
2. ✅ Statistics.pushes incremented
3. ✅ wins/losses unchanged

#### Scenario 5: Track Multiple Hands (8 wins, 10 losses, 2 pushes)
1. ✅ Play 20 hands with predetermined outcomes
2. ✅ Statistics.handsPlayed = 20
3. ✅ Statistics.wins = 8
4. ✅ Statistics.losses = 10
5. ✅ Statistics.pushes = 2
6. ✅ Statistics.winRate = 0.4 (8/20)

#### Scenario 6: Total Winnings Calculation
1. ✅ Play hand with -50 payout (loss)
2. ✅ Bankroll: 1000 → 950
3. ✅ Statistics.totalWinnings = -50

#### Scenario 7: Average Bet Calculation
1. ✅ Bets: 50, 50, 100, 100
2. ✅ Average = 75
3. ✅ Statistics.averageBet = 75

#### Scenario 8: Persistent Statistics Across Hands
1. ✅ Complete hand 1: win
2. ✅ Complete hand 2: loss
3. ✅ Complete hand 3: win
4. ✅ Statistics accumulated correctly at each step

#### Scenario 9: Win Rate Precision
1. ✅ Various hand counts (1, 5, 10, 100)
2. ✅ Win rate calculated with floating-point precision
3. ✅ No rounding errors in percentage display

#### Scenario 10: Reset Statistics
1. ✅ Play hands, accumulate stats
2. ✅ Restart session
3. ✅ All statistics reset to 0

---

### Error Handling Tests (5+ scenarios)

**File**: `tests/integration/errors.test.js`  
**Task**: T076

#### Scenario 1: Invalid Phase Transition
1. ✅ Try to hit during betting phase
2. ✅ System rejects with error message
3. ✅ Game state unchanged

#### Scenario 2: Bankroll Zero Edge Case
1. ✅ Bankroll reaches 0 after loss
2. ✅ Betting phase becomes disabled
3. ✅ "Game Over" message displays
4. ✅ Restart option offered

#### Scenario 3: Deck Corruption Recovery
1. ✅ Simulate missing card in deck
2. ✅ System detects anomaly
3. ✅ Clear error logged
4. ✅ Automatic reshuffle attempts recovery

#### Scenario 4: State Deserialization from localStorage
1. ✅ Load corrupted session JSON
2. ✅ System fails gracefully
3. ✅ Starts new session instead of crashing

#### Scenario 5: Concurrent Hit Requests (Race Condition)
1. ✅ Multiple hit() calls in quick succession
2. ✅ Only one card dealt
3. ✅ State remains consistent

---

**Integration Tests Subtotal: 25+ tests**

---

## Phase 3-4: Contract Tests - React Components & Hooks

These tests verify component rendering, prop handling, and hook state shape.

### useGameState Hook Contract (8+ tests)

**File**: `tests/contract/useGameState.test.js`  
**Task**: T029

#### Test Suite: State Shape
1. ✅ `useGameState returns state object with all required properties`
    - Expected properties: bankroll, games[], statistics, currentGame, deck, gamePhase, selectedBetAmount, errorMessage

2. ✅ `useGameState returns action functions`
    - Expected: placeBet, hit, stand, newHand, restartSession

3. ✅ `useGameState initializes with correct default values`
    - bankroll = initialBankroll (1000)
    - gamePhase = 'betting'
    - currentGame = null
    - statistics all zeros

#### Test Suite: placeBet Action
4. ✅ `placeBet deducts amount from bankroll`
    - Before: bankroll=1000
    - After placeBet(50): bankroll=950

5. ✅ `placeBet creates currentGame with 2 cards dealt`
    - After placeBet(50): currentGame.playerHand.cards.length === 2
    - After placeBet(50): currentGame.dealerHand.cards.length === 2

6. ✅ `placeBet validates bet (rejects invalid amounts)`
    - placeBet(0) → error
    - placeBet(1500) with bankroll=1000 → error

#### Test Suite: hit Action
7. ✅ `hit adds card to player hand`
    - Before: playerHand.cards.length = 2
    - After hit(): playerHand.cards.length = 3

8. ✅ `hit updates player hand value`
    - Verify recalculation after new card dealt

#### Test Suite: stand Action
9. ✅ `stand ends player turn and starts dealer auto-play`
    - gamePhase transitions to 'dealerTurn'
    - Dealer logic executes

#### Test Suite: newHand Action
10. ✅ `newHand resets to betting phase`
    - gamePhase = 'betting'
    - currentGame = null
    - selectedBetAmount = 0

11. ✅ `newHand archives completed game`
    - games[] length incremented

#### Test Suite: restartSession Action
12. ✅ `restartSession clears all data`
    - bankroll = initialBankroll
    - games[] = []
    - statistics all zeros

---

### Game Component Contract (5+ tests)

**File**: `tests/contract/Game.test.js`  
**Task**: T036

#### Test Suite: Conditional Rendering
1. ✅ `Game component renders BettingPhase when gamePhase='betting'`
    - Contains: Input field, Place Bet button, bankroll display

2. ✅ `Game component renders GameTable when gamePhase='dealing'`
    - Contains: Dealer hand, Player hand

3. ✅ `Game component renders GameTable + Controls when gamePhase='playerTurn'`
    - Contains: Hit button, Stand button

4. ✅ `Game component renders GameResult when gamePhase='complete'`
    - Contains: Outcome message (Win/Loss/Push/Bust)

5. ✅ `Game component renders Statistics when statistics present`
    - Contains: Stats table with all metrics

---

### BettingPhase Component Contract (5+ tests)

**File**: `tests/contract/BettingPhase.test.js`  
**Task**: T051

#### Test Suite: UI Rendering
1. ✅ `BettingPhase renders input field for custom bet`
    - Input accepts numeric values

2. ✅ `BettingPhase renders preset bet buttons`
    - Buttons: 25, 50, 100 (clickable)

3. ✅ `BettingPhase renders Place Bet button`
    - Initially enabled (if bankroll > 0)

4. ✅ `BettingPhase displays current bankroll`
    - Shows balance prominently

#### Test Suite: Interactions
5. ✅ `BettingPhase calls onBet callback with amount`
    - Click preset button → onBet(25)
    - Enter custom amount → Place Bet → onBet(custom)

6. ✅ `BettingPhase disables Place Bet if bet > bankroll`
    - Button disabled when input > bankroll

7. ✅ `BettingPhase displays error message for invalid bet`
    - Tries to enter negative → Error message
    - Tries to enter 0 → Error message

8. ✅ `BettingPhase updates selected bet amount on input change`
    - Type '50' → selectedBetAmount = 50

---

### GameTable Component Contract (4+ tests)

**File**: `tests/contract/GameTable.test.js`  
**Task**: T042

#### Test Suite: Display
1. ✅ `GameTable renders dealer hand`
    - Dealer cards visible

2. ✅ `GameTable hides dealer's second card during playerTurn`
    - Dealer shows 1 card + hidden card placeholder

3. ✅ `GameTable reveals dealer's second card after playerTurn`
    - When gamePhase changes to 'dealerTurn'

4. ✅ `GameTable renders player hand`
    - Player cards visible with total value

---

### Hand Component Contract (3+ tests)

**File**: `tests/contract/Hand.test.js`  
**Task**: T040

#### Test Suite: Display
1. ✅ `Hand component renders all cards in array`
    - Map over cards[], render each

2. ✅ `Hand component displays hand value`
    - Shows total calculated value

3. ✅ `Hand component marks bust hands`
    - Red styling or "BUST" indicator if value > 21

---

### Card Component Contract (4+ tests)

**File**: `tests/contract/Card.test.js`  
**Task**: T038

#### Test Suite: Display
1. ✅ `Card component displays suit and rank`
    - Shows "Ace of Hearts" or "A♥"

2. ✅ `Card component displays card value`
    - Shows numeric value (1 for Ace, 10 for Face cards)

3. ✅ `Card component renders hidden card when hidden=true`
    - Shows card back image or "?" placeholder

4. ✅ `Card component renders normal card when hidden=false`
    - Shows full card design

---

### Controls Component Contract (3+ tests)

**File**: `tests/contract/Controls.test.js`  
**Task**: T044

#### Test Suite: Buttons & Interactions
1. ✅ `Controls component renders Hit button`
    - Calls onHit() when clicked

2. ✅ `Controls component renders Stand button`
    - Calls onStand() when clicked

3. ✅ `Controls component disables buttons when not playerTurn`
    - Buttons disabled during dealing/dealerTurn phases

---

### GameResult Component Contract (3+ tests)

**File**: `tests/contract/GameResult.test.js`  
**Task**: T046

#### Test Suite: Messages
1. ✅ `GameResult displays "Blackjack!" for playerBlackjack`

2. ✅ `GameResult displays "You Win!" for playerWin`

3. ✅ `GameResult displays "Dealer Wins" for dealerWin`

4. ✅ `GameResult displays "Push (Tie)" for push`

5. ✅ `GameResult displays "Bust!" for playerBust`

6. ✅ `GameResult shows payout amount`
    - "+50", "+75", "-50", "0"

---

### Bankroll Component Contract (2+ tests)

**File**: `tests/contract/Bankroll.test.js`  
**Task**: T053

#### Test Suite: Display
1. ✅ `Bankroll component displays current balance`

2. ✅ `Bankroll component updates when bankroll prop changes`

---

### Statistics Component Contract (3+ tests)

**File**: `tests/contract/Statistics.test.js`  
**Task**: T064

#### Test Suite: Display
1. ✅ `Statistics component renders table with all metrics`
    - Columns: Hands, Wins, Losses, Pushes, Win Rate %, Total Winnings

2. ✅ `Statistics component displays values correctly`
    - handsPlayed=20, wins=8, losses=10, pushes=2, winRate=40%, totalWinnings=-100

3. ✅ `Statistics component formats percentages`
    - Shows "40%" not "0.4"

---

### Service Contract Tests (35+ additional)

Detailed in [service-contracts.md](contracts/service-contracts.md):
- cardService: 8 contract tests
- deckService: 9 contract tests
- handService: 15+ contract tests
- gameRulesService: 16+ contract tests
- storageService: Already counted (6 tests)

---

**Contract Tests Subtotal: 56+ tests**

---

## Phase 6: Additional Validation Tests

### Acceptance Testing (per User Stories)

**File**: `tests/acceptance/user-stories.test.js`  
**Task**: T089

#### User Story 1: Play a Single Hand
- ✅ Scenario 1: Deal cards and display two-card hand
- ✅ Scenario 2: Player hits and receives card
- ✅ Scenario 3: Player stands and dealer plays
- ✅ Scenario 4: Dealer auto-plays correctly (hit on <17, stand on >=17)
- ✅ Scenario 5: Winner comparison works
- ✅ Scenario 6: Blackjack detected with 1.5x payout
- ✅ Scenario 7: Bust detected and hand ends

#### User Story 2: Betting System
- ✅ Scenario 1: Bet screen displays before dealing
- ✅ Scenario 2: Valid bet accepted and reserved
- ✅ Scenario 3: Win gives 1:1 return
- ✅ Scenario 4: Blackjack gives 1.5:1 return
- ✅ Scenario 5: Loss deducts bet
- ✅ Scenario 6: Push returns original bet

#### User Story 3: Game Statistics
- ✅ Scenario 1: Statistics view shows all metrics after hands played
- ✅ Scenario 2: Win rate calculated as percentage (8/20 = 40%)
- ✅ Scenario 3: New session resets counters to zero

---

### Performance Tests (3+ tests)

**File**: `tests/performance/performance.test.js`  
**Task**: T082

1. ✅ `Deck shuffle completes in <50ms`
   - `shuffle(deck)` taken with performance.now()

2. ✅ `Hit action completes in <100ms`
   - `hit()` call duration measured

3. ✅ `Game phase transitions in <100ms`
   - Stand → dealerTurn → complete measured

---

### Accessibility Tests (3+ tests)

**File**: `tests/accessibility/a11y.test.js`  
**Task**: T084-T085

1. ✅ `All buttons have ARIA labels`
   - "Hit Button", "Stand Button", "Place Bet Button"

2. ✅ `Keyboard navigation works (Tab through interactive elements)`

3. ✅ `Screen reader announces game state changes`
   - "Player wins with 20"
   - "Blackjack!"

---

### Responsive Design Tests (2+ tests)

**File**: `tests/responsive/responsive.test.js`  
**Task**: T086

1. ✅ `Game displays correctly on mobile (320px width)`

2. ✅ `Game displays correctly on tablet (768px width)`

3. ✅ `Game displays correctly on desktop (1080px+ width)`

---

### Edge Case Tests (5+ tests)

**File**: `tests/edge-cases/edge-cases.test.js`  
**Task**: T075

1. ✅ `Player hit on 21 is prevented`

2. ✅ `Bet exceeding bankroll is rejected`

3. ✅ `Bankroll = 0 ends game`

4. ✅ `Deck reshuffle triggered at exactly 25%`

5. ✅ `Multiple Aces handled correctly (Ace-Ace-9 = 21)`

---

## Test Summary by Category

| Category | Count | Files | Phase |
|----------|-------|-------|-------|
| **Unit Tests** | 50+ | tests/unit/*.test.js | 2 |
| cardService | 8 | cardService.test.js | 2 |
| deckService | 9 | deckService.test.js | 2 |
| handService | 15+ | handService.test.js | 2 |
| gameRulesService | 16+ | gameRulesService.test.js | 2 |
| storageService | 6 | storageService.test.js | 2 |
| validators | 6+ | validators.test.js | 2 |
| **Integration Tests** | 25+ | tests/integration/*.test.js | 3-4 |
| gameFlow | 5+ | gameFlow.test.js | 3 |
| betting | 5+ | betting.test.js | 4 |
| statistics | 10+ | statistics.test.js | 5 |
| errorHandling | 5+ | errors.test.js | 6 |
| **Contract Tests** | 56+ | tests/contract/*.test.js | 3-4 |
| useGameState | 12+ | useGameState.test.js | 3 |
| Game component | 5+ | Game.test.js | 3 |
| BettingPhase | 8+ | BettingPhase.test.js | 4 |
| GameTable | 4+ | GameTable.test.js | 3 |
| Hand | 3+ | Hand.test.js | 3 |
| Card | 4+ | Card.test.js | 3 |
| Controls | 3+ | Controls.test.js | 3 |
| GameResult | 6+ | GameResult.test.js | 3 |
| Bankroll | 2+ | Bankroll.test.js | 4 |
| Statistics | 3+ | Statistics.test.js | 5 |
| Service contracts | 35+ | service-contracts.test.js | 2 |
| **Acceptance Tests** | 15+ | tests/acceptance/user-stories.test.js | 6 |
| **Performance Tests** | 3+ | tests/performance/performance.test.js | 6 |
| **Accessibility Tests** | 3+ | tests/accessibility/a11y.test.js | 6 |
| **Responsive Tests** | 3+ | tests/responsive/responsive.test.js | 6 |
| **Edge Case Tests** | 5+ | tests/edge-cases/edge-cases.test.js | 6 |
| **TOTAL** | **130+** | 25+ test files | 2-6 |

---

## How to Execute Tests

### During Development (Continuous)
```bash
# Watch mode - re-run tests on file change
npm run test -- --watch

# UI mode - visual test runner in browser
npm run test -- --ui
```

### Before Committing
```bash
# Full test suite
npm run test

# With coverage report
npm run test -- --coverage

# Specific file/phase
npm run test cardService
npm run test -- tests/integration/
```

### Quality Gates
- **Phase completion**: All tests for phase must pass (not just run)
- **Build step**: `npm run test` must exit 0 before build
- **Coverage target**: 80%+ services, 70%+ components
- **No skipped tests**: `it.skip()` or `describe.skip()` must be resolved before merge

---

## Test Execution Order

1. **Phase 1 Setup**: No tests (configuration only)
2. **Phase 2 Foundational**: Run unit tests continuously
   - T010-T028: Write test, implement, verify all 50+ unit tests pass
3. **Phase 3 US1 MVP**: Run unit + integration tests
   - T029-T050: Add contract tests for components, verify integration flows
4. **Phase 4 US2 Betting**: Add integration betting tests
   - T051-T063: Verify betting logic integrated, all flows pass
5. **Phase 5 US3 Statistics**: Add integration statistics tests
   - T064-T072: Verify stats tracking, persistence, accuracy
6. **Phase 6 Polish**: Run full suite + additional tests
   - T073-T093: Performance, accessibility, edge cases, stress tests

---

## Notes

- **TDD Discipline**: Tests are written first, every time. Red → Green → Refactor.
- **Deterministic**: All tests should produce same result regardless of run order (no test dependencies).
- **Mocking**: Use Vitest mocks for localStorage during unit tests to avoid side effects.
- **Fixtures**: Consider creating test data factories (CardFactory, DeckFactory) for complex objects.
- **Coverage**: Aim for 100% service coverage, 70%+ component coverage.

---

**Test Plan Complete**: 130+ test cases mapped to implementation tasks across 25+ test files. Ready for Phase 2 implementation.
