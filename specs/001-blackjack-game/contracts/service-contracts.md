# Service Contracts: Game Logic

**Phase**: 1 - Design  
**Date**: 2026-02-14  
**Type**: Implementation Contracts

These contracts define the exact interface each service must implement. All implementations must match these signatures and behaviors exactly.

---

## cardService.js Contract

**Purpose**: Create and manage individual card objects  
**File**: `src/services/cardService.js`  
**No React Dependencies**: Pure JavaScript functions

### createCard(suit, rank)

Creates a single Card object.

**Signature**:
```javascript
createCard(suit: string, rank: string): Card
```

**Parameters**:
- `suit`: One of 'Hearts', 'Diamonds', 'Clubs', 'Spades'
- `rank`: One of 'Ace', '2', '3', ..., '10', 'Jack', 'Queen', 'King'

**Returns**: Card object
```javascript
{
  suit: string,
  rank: string,
  value: number, // 1 for Ace, 2-9 for 2-9, 10 for 10/J/Q/K
  id: string // Format: '[Suit[0]]-[Rank]', e.g., 'H-A', 'C-K'
}
```

**Contract Tests**:
```javascript
it('creates card with correct suit', () => {
  const card = createCard('Hearts', 'Ace');
  expect(card.suit).toBe('Hearts');
});

it('assigns correct value to each rank', () => {
  expect(createCard('Hearts', 'Ace').value).toBe(1);
  expect(createCard('Hearts', '5').value).toBe(5);
  expect(createCard('Hearts', '10').value).toBe(10);
  expect(createCard('Hearts', 'King').value).toBe(10);
});

it('generates unique id in format [Suit[0]]-[Rank]', () => {
  expect(createCard('Hearts', 'Ace').id).toBe('H-A');
  expect(createCard('Clubs', 'King').id).toBe('C-K');
});
```

### createDeck()

Creates a standard 52-card deck.

**Signature**:
```javascript
createDeck(): Deck
```

**Returns**: Deck object with 52 unique cards
```javascript
{
  cards: Card[], // 52 cards, one of each suit-rank combination
  initialSize: 52,
  reshuffleThreshold: 13 // 25% of 52
}
```

**Contract Tests**:
```javascript
it('creates deck with exactly 52 cards', () => {
  const deck = createDeck();
  expect(deck.cards.length).toBe(52);
});

it('creates one of each suit-rank combination', () => {
  const deck = createDeck();
  const ids = deck.cards.map(c => c.id);
  expect(new Set(ids).size).toBe(52); // All unique
});

it('sets initialSize to 52 and threshold to 13', () => {
  const deck = createDeck();
  expect(deck.initialSize).toBe(52);
  expect(deck.reshuffleThreshold).toBe(13);
});
```

---

## deckService.js Contract

**Purpose**: Manage deck operations (shuffle, deal)  
**File**: `src/services/deckService.js`  
**Depends On**: cardService.createDeck()

### shuffle(deck)

Randomizes card order in deck (Fisher-Yates shuffle). Modifies deck in-place.

**Signature**:
```javascript
shuffle(deck: Deck): Deck
```

**Parameters**:
- `deck`: Deck object to shuffle

**Returns**: Same deck object (shuffled in-place)

**Behavior**:
- Guarantees all 52 cards remain in deck
- Uses Fisher-Yates algorithm for uniform randomness
- Can be called multiple times; always produces valid shuffled state

**Contract Tests**:
```javascript
it('maintains all cards after shuffle', () => {
  const deck = createDeck();
  const beforeIds = new Set(deck.cards.map(c => c.id));
  shuffle(deck);
  const afterIds = new Set(deck.cards.map(c => c.id));
  expect(afterIds).toEqual(beforeIds);
});

it('returns shuffled deck (very different order most times)', () => {
  const deck1 = createDeck();
  const deck2 = createDeck();
  shuffle(deck1);
  shuffle(deck2);
  const order1 = deck1.cards.slice(0, 5).map(c => c.id).join('-');
  const order2 = deck2.cards.slice(0, 5).map(c => c.id).join('-');
  // Probability of order1 === order2 is 1 in billions (safe to test)
  expect(order1).not.toBe(order2);
});
```

### dealCard(deck)

Removes and returns the top card from deck.

**Signature**:
```javascript
dealCard(deck: Deck): Card
```

**Parameters**:
- `deck`: Deck object to deal from

**Returns**: Top card from deck (removed from deck.cards)

**Behavior**:
- Removes card from deck (deck.cards.length decreases by 1)
- Always deals from top (first card in cards array)
- Throws error if deck is empty

**Contract Tests**:
```javascript
it('removes card from deck and returns it', () => {
  const deck = createDeck();
  shuffle(deck);
  const beforeCount = deck.cards.length;
  const card = dealCard(deck);
  expect(deck.cards.length).toBe(beforeCount - 1);
  expect(card).toBeDefined();
  expect(card.id).toBeDefined();
});

it('throws error if deck is empty', () => {
  const deck = createDeck();
  deck.cards = []; // Empty deck
  expect(() => dealCard(deck)).toThrow();
});
```

### needsReshuffle(deck)

Checks if deck should be reshuffled (reached threshold).

**Signature**:
```javascript
needsReshuffle(deck: Deck): boolean
```

**Parameters**:
- `deck`: Deck object to check

**Returns**: true if remaining cards <= reshuffleThreshold (13 for standard deck), else false

**Contract Tests**:
```javascript
it('returns false for full deck', () => {
  const deck = createDeck();
  expect(needsReshuffle(deck)).toBe(false);
});

it('returns true when cards <= threshold', () => {
  const deck = createDeck();
  deck.cards = deck.cards.slice(0, 13); // Threshold exactly
  expect(needsReshuffle(deck)).toBe(true);
});

it('returns false when cards > threshold', () => {
  const deck = createDeck();
  deck.cards = deck.cards.slice(0, 14); // Just above threshold
  expect(needsReshuffle(deck)).toBe(false);
});
```

---

## handService.js Contract

**Purpose**: Calculate hand values, detect blackjack/bust  
**File**: `src/services/handService.js`  
**No React Dependencies**: Pure JavaScript functions

### calculateHandValue(cards)

Calculates total value of hand, handling Aces optimally.

**Signature**:
```javascript
calculateHandValue(cards: Card[]): number
```

**Parameters**:
- `cards`: Array of Card objects

**Returns**: Integer 0-31 (0 for empty hand, up to 21 for valid hands, 22+ for busts)

**Behavior**:
- Aces start as 1, converted to 11 if hand value < 21 with conversion
- Maximizes hand value without exceeding 21 if possible
- Works with any number of Aces

**Examples**:
- [A, K] → 21 (Ace as 11)
- [A, 9, 5] → 15 (Ace as 1, since 1+9+5=15 is best)
- [A, A, 9] → 21 (one Ace as 11, one as 1)
- [5, 7, 9] → 21
- [K, Q, 5] → 25 (bust)

**Contract Tests**:
```javascript
it('calculates simple hands correctly', () => {
  const hand = [{ value: 5 }, { value: 7 }];
  expect(calculateHandValue(hand)).toBe(12);
});

it('converts Ace to 11 when beneficial (A + K = 21)', () => {
  const hand = [{ rank: 'Ace', value: 1 }, { value: 10 }];
  expect(calculateHandValue(hand)).toBe(21);
});

it('keeps Ace as 1 when necessary (A + 9 + 5 = 15)', () => {
  const hand = [{ rank: 'Ace', value: 1 }, { value: 9 }, { value: 5 }];
  expect(calculateHandValue(hand)).toBe(15);
});

it('handles multiple Aces correctly (A + A + 9 = 21)', () => {
  const hand = [
    { rank: 'Ace', value: 1 },
    { rank: 'Ace', value: 1 },
    { value: 9 }
  ];
  expect(calculateHandValue(hand)).toBe(21);
});

it('returns 0 for empty hand', () => {
  expect(calculateHandValue([])).toBe(0);
});
```

### isBlackjack(cards)

Detects if hand is blackjack (21 with exactly 2 cards).

**Signature**:
```javascript
isBlackjack(cards: Card[]): boolean
```

**Parameters**:
- `cards`: Array of Card objects

**Returns**: true if exactly 2 cards totaling 21, else false

**Contract Tests**:
```javascript
it('returns true for 21 with 2 cards (Ace + King)', () => {
  const hand = [
    { rank: 'Ace', value: 1 },
    { value: 10 }
  ];
  expect(isBlackjack(hand)).toBe(true);
});

it('returns false for 21 with 3+ cards', () => {
  const hand = [{ value: 7 }, { value: 7 }, { value: 7 }];
  expect(isBlackjack(hand)).toBe(false);
});

it('returns false for non-21 hands', () => {
  const hand = [{ value: 10 }, { value: 9 }];
  expect(isBlackjack(hand)).toBe(false);
});
```

### isBust(cards)

Detects if hand exceeds 21.

**Signature**:
```javascript
isBust(cards: Card[]): boolean
```

**Parameters**:
- `cards`: Array of Card objects

**Returns**: true if hand value > 21, else false

**Contract Tests**:
```javascript
it('returns true for hand > 21', () => {
  const hand = [{ value: 10 }, { value: 10 }, { value: 5 }];
  expect(isBust(hand)).toBe(true);
});

it('returns false for hand <= 21', () => {
  const hand = [{ value: 10 }, { value: 10 }];
  expect(isBust(hand)).toBe(false);
});
```

---

## gameRulesService.js Contract

**Purpose**: Determine winner, calculate payouts, apply game rules  
**File**: `src/services/gameRulesService.js`  
**Depends On**: cardService, handService

### determineWinner(playerValue, dealerValue, playerBust, dealerBust)

Determines outcome of completed hand comparing final values.

**Signature**:
```javascript
determineWinner(
  playerValue: number,
  dealerValue: number,
  playerBust: boolean,
  dealerBust: boolean
): string
```

**Parameters**:
- `playerValue`: Final hand value (0-31)
- `dealerValue`: Final hand value (0-31)
- `playerBust`: true if player busted
- `dealerBust`: true if dealer busted

**Returns**: One of:
- `'playerBust'` - Player exceeded 21 (immediate loss)
- `'dealerBust'` - Dealer exceeded 21, player didn't (player wins)
- `'playerWin'` - Player closer to 21
- `'dealerWin'` - Dealer closer to 21
- `'push'` - Both hands same value (tie)

**Contract Tests**:
```javascript
it('returns playerBust if player > 21', () => {
  expect(determineWinner(25, 18, true, false)).toBe('playerBust');
});

it('returns dealerBust if dealer > 21 and player didn\'t', () => {
  expect(determineWinner(19, 25, false, true)).toBe('dealerBust');
});

it('returns playerWin if player closer to 21', () => {
  expect(determineWinner(20, 17, false, false)).toBe('playerWin');
});

it('returns dealerWin if dealer closer to 21', () => {
  expect(determineWinner(18, 20, false, false)).toBe('dealerWin');
});

it('returns push if same value', () => {
  expect(determineWinner(18, 18, false, false)).toBe('push');
});
```

### calculatePayout(bet, result, isPlayerBlackjack)

Calculates chips gained/lost based on game result.

**Signature**:
```javascript
calculatePayout(
  bet: number,
  result: string,
  isPlayerBlackjack: boolean
): number
```

**Parameters**:
- `bet`: Bet amount (positive integer)
- `result`: Result string from determineWinner
- `isPlayerBlackjack`: true if player has blackjack

**Returns**: Payout amount (positive = winnings, negative = loss, 0 = no change)

**Payout Rules**:
- Loss (`playerBust`, `dealerWin`): return `-bet`
- RegularWin (`playerWin`, `dealerBust`): return `+bet` (1:1)
- BlackjackWin: return `+1.5 * bet` (1.5:1)
- Push: return `0`

**Contract Tests**:
```javascript
it('returns -bet for playerBust', () => {
  expect(calculatePayout(50, 'playerBust', false)).toBe(-50);
});

it('returns -bet for dealerWin', () => {
  expect(calculatePayout(50, 'dealerWin', false)).toBe(-50);
});

it('returns +bet for regular playerWin', () => {
  expect(calculatePayout(50, 'playerWin', false)).toBe(50);
});

it('returns +1.5*bet for blackjack win', () => {
  expect(calculatePayout(50, 'playerWin', true)).toBe(75);
});

it('returns +bet for dealerBust', () => {
  expect(calculatePayout(50, 'dealerBust', false)).toBe(50);
});

it('returns 0 for push', () => {
  expect(calculatePayout(50, 'push', false)).toBe(0);
});
```

### shouldDealerHit(dealerValue)

Determines if dealer should take another card.

**Signature**:
```javascript
shouldDealerHit(dealerValue: number): boolean
```

**Parameters**:
- `dealerValue`: Current dealer hand value (0-21, or > 21 if bust)

**Returns**: true if dealer should hit (value < 17), false if dealer should stand (value >= 17)

**Behavior**:
- Dealer hits on hard 16 or less
- Dealer stands on 17 or higher (including soft 17)
- Note: "soft" = hand with Ace counted as 11; determined before reaching this function

**Contract Tests**:
```javascript
it('returns true for hand < 17', () => {
  expect(shouldDealerHit(16)).toBe(true);
  expect(shouldDealerHit(5)).toBe(true);
});

it('returns false for hand >= 17', () => {
  expect(shouldDealerHit(17)).toBe(false);
  expect(shouldDealerHit(18)).toBe(false);
  expect(shouldDealerHit(21)).toBe(false);
});
```

---

## storageService.js Contract

**Purpose**: Abstract localStorage operations for session persistence  
**File**: `src/services/storageService.js`

### saveSession(sessionId, sessionData)

Saves session to localStorage.

**Signature**:
```javascript
saveSession(sessionId: string, sessionData: object): void
```

**Parameters**:
- `sessionId`: Unique session identifier
- `sessionData`: Complete GameSession object

**Behavior**:
- Stores under key: `blackjack_session_${sessionId}`
- Must convert objects to JSON strings

### loadSession(sessionId)

Loads session from localStorage.

**Signature**:
```javascript
loadSession(sessionId: string): object | null
```

**Returns**: Parsed GameSession object or null if not found

### deleteSession(sessionId)

Removes session from localStorage.

**Signature**:
```javascript
deleteSession(sessionId: string): void
```

---

## Testing All Contracts

Run all contract tests to verify implementations:

```bash
npm run test -- --grep="Contract"
# or
npm run test -- tests/contract/
```

Implementations passing all contract tests are guaranteed to work correctly with the rest of the system.
