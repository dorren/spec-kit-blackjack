# Feature Specification: Blackjack Card Game

**Feature Branch**: `001-blackjack-game`  
**Created**: 2026-02-14  
**Status**: Draft  
**Input**: User description: "Build a blackjack card game"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Play a Single Hand (Priority: P1)

A player sits down at the virtual blackjack table and plays a complete hand from deal to outcome. The player receives two cards, reviews their hand value, decides whether to hit (take another card) or stand (keep current hand), and sees the outcome compared to the dealer's hand.

**Why this priority**: This is the core gameplay loop that defines blackjack. Without this, the game cannot function. Delivers the fundamental blackjack experience.

**Independent Test**: Can be fully tested by creating a new game, dealing initial cards, executing hit/stand actions, and verifying the winner determination produces correct results.

**Acceptance Scenarios**:

1. **Given** a new game starts, **When** cards are dealt, **Then** player receives 2 cards and dealer's first card is visible (second card hidden)
2. **Given** player has a valid hand under 21, **When** player selects "Hit", **Then** one new card is added to player's hand and new total is displayed
3. **Given** player has a valid hand under 21, **When** player selects "Stand", **Then** dealer plays automatically and final hands are compared
4. **Given** dealer's hand is less than 17, **When** dealer's turn begins, **Then** dealer automatically takes cards until reaching 17 or higher
5. **Given** game is complete, **When** comparing final hands, **Then** winner is determined: player wins if closer to 21, dealer wins if closer, or push (tie) if equal
6. **Given** player's hand reaches 21 exactly with first two cards, **When** blackjack is detected, **Then** player automatically wins with 1.5x payout indication
7. **Given** player or dealer's hand exceeds 21, **When** bust condition triggered, **Then** that hand loses immediately

---

### User Story 2 - Betting System (Priority: P2)

Before each hand, a player places a monetary bet. The player specifies an amount from their available balance, and if they win, they receive winnings based on standard blackjack payouts (1:1 for normal win, 1.5:1 for blackjack). If they lose, their bet is deducted.

**Why this priority**: Betting provides the economic stakes and motivation for gameplay decisions. Essential for a realistic blackjack experience. Can be independently implemented after basic game flow works.

**Independent Test**: Can be fully tested by starting a game with a known bankroll, placing a bet, playing a complete hand, verifying that winnings/losses are correctly calculated and bankroll is updated.

**Acceptance Scenarios**:

1. **Given** game ready to start, **When** bet screen displays, **Then** player can enter bet amount and confirm
2. **Given** player has balance of 1000 chips, **When** player places a valid bet of 50 chips, **Then** bet is accepted and 50 chips are reserved
3. **Given** player wins with regular hand, **When** hand resolves, **Then** player receives original bet plus equal amount (2:1 total return)
4. **Given** player wins with blackjack, **When** hand resolves, **Then** player receives original bet plus 1.5x amount (2.5:1 total return)
5. **Given** player loses hand, **When** hand resolves, **Then** bet amount is deducted from bankroll
6. **Given** it's a push (tie), **When** hand resolves, **Then** original bet is returned (no gain or loss)

---

### User Story 3 - Game Statistics (Priority: P3)

After playing multiple hands, the player can view statistics about their session: total hands played, wins, losses, pushes, total winnings/losses, and win rate percentage. This helps players track their performance.

**Why this priority**: Statistics provide feedback and tracking. Valuable for player engagement and learning. Can be added after core gameplay is solid.

**Independent Test**: Can be fully tested by playing multiple hands with known outcomes, then requesting statistics and verifying counts and percentages match actual gameplay.

**Acceptance Scenarios**:

1. **Given** player has completed multiple hands, **When** statistics view is requested, **Then** display shows: total hands, wins, losses, pushes, net winnings/losses
2. **Given** 8 wins out of 20 hands played, **When** statistics calculated, **Then** win rate shows as 40%
3. **Given** player starts a new session, **When** statistics view requested, **Then** all counters reset to zero

---

### Edge Cases

- What happens when player's bankroll reaches zero? (Game should end, offer replay option)
- What happens when player tries to hit on 21? (System should prevent or show error)
- What happens when bet amount exceeds available balance? (Bet should not be accepted)
- How are Aces handled when they can be 1 or 11? (System should use 11 when possible without busting, otherwise use 1)
- What if deck runs low after multiple hands? (System shall reshuffle when deck reaches 25% of original capacity, following industry standard casino practice)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST initialize a standard 52-card deck (no jokers) with four copies of each rank and suit
- **FR-002**: System MUST deal exactly 2 cards to player and 2 cards to dealer at game start
- **FR-003**: System MUST hide the dealer's second card until dealer's turn begins
- **FR-004**: System MUST calculate hand values correctly, treating Aces as 11 or 1 to maximize hand value without exceeding 21
- **FR-005**: System MUST allow player to request additional cards (Hit) one at a time until they Stand, Bust, or reach 5 cards
- **FR-006**: System MUST allow player to Stand (end their turn) at any time with a valid hand
- **FR-007**: System MUST automatically execute dealer play: dealer hits on 16 or less, stands on 17 or higher (hard or soft)
- **FR-008**: System MUST determine winner by comparing final hand values: player wins if closer to 21, dealer wins if closer (both under 21 or dealer does not bust), push if equal
- **FR-009**: System MUST detect and announce blackjack (21 with exactly 2 cards) with appropriate 1.5x payout multiplier
- **FR-010**: System MUST detect and announce bust (hand value exceeding 21) and end that hand immediately
- **FR-011**: System MUST track player's chip/currency balance and deduct losing bets, add winning bets
- **FR-012**: System MUST accept bet amounts as positive integers within player's available balance
- **FR-013**: System MUST prevent game play if player's balance is zero
- **FR-014**: System MUST track cumulative statistics: hands played, wins, losses, pushes, total winnings/losses
- **FR-015**: System MUST display current hand values (showing card breakdown) to player at all times during play
- **FR-016**: System MUST display dealer's visible card(s) and final value when dealer's turn is revealed

### Key Entities *(include if feature involves data)*

- **Card**: Represents a single playing card with Suit (Hearts, Diamonds, Clubs, Spades) and Rank (Ace, 2-10, Jack, Queen, King). Blackjack value determined by rank.

- **Hand**: Represents a collection of cards held by player or dealer. Has aggregated properties: card count, hand value (summed considering Aces), status (active, stand, bust, blackjack, push, win, loss).

- **Deck**: Standard 52-card deck. Tracks remaining cards. Supports shuffle and deal operations. Can be modified to use single or multiple deck shoes.

- **Game**: Represents a single hand of blackjack. Contains player hand, dealer hand, current turn indicator, bet amount, and outcome. Progresses through states: betting → dealing → player_turn → dealer_turn → complete.

- **GameSession**: Tracks player's continuous play across multiple hands. Contains current bankroll/balance, list of completed hands, and aggregate statistics (win/loss counts, total profit/loss).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Player can complete a full game (deal, act, compare, determine winner) in under 30 seconds for a valid hand
- **SC-002**: Hand value calculations are 100% accurate across all possible card combinations
- **SC-003**: Winner determination is correct 100% of the time per standard blackjack rules
- **SC-004**: Player can successfully place and modify bets without errors
- **SC-005**: Game supports continuous play of at least 50 consecutive hands without performance degradation
- **SC-006**: Statistics track and display accurately (zero calculation errors across 100+ test hands)
- **SC-007**: System handles edge cases (bust, blackjack, push, tie) with appropriate outcomes 100% of the time

## Assumptions

- Standard casino rules apply: player and dealer each receive 2 cards, dealer hits on 16 or less, player wins with closest-to-21 without busting
- Single 52-card deck is sufficient for MVP (shoe/multiple deck expansion is future enhancement)
- Game is single-player vs dealer (no multiplayer scenarios in MVP)
- Betting uses simplified chip system, not real currency
- No insurance or side bets in MVP (standard basic blackjack only)
- Game resumes until player runs out of chips or chooses to quit
