# Implementation Plan: Blackjack Card Game

**Branch**: `001-blackjack-game` | **Date**: 2026-02-14 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/001-blackjack-game/spec.md`

## Summary

Build a fully playable single-player blackjack card game in React JavaScript. Players start with a chip bankroll, place bets, play hands against the dealer with hit/stand decisions, and track statistics. Core gameplay follows standard casino rules: player and dealer each receive 2 cards, dealer hits on 16 or less, player wins if closer to 21 without busting. MVP focuses on P1 (single hand gameplay) with P2 (betting) and P3 (statistics) as prioritized extensions.

Technical approach: React for UI/game state management, JavaScript for game logic (card shuffling, hand calculation, winner determination), localStorage for session persistence. Game loop driven by player actions, immediate visual feedback on all hand changes.

## Technical Context

**Language/Version**: JavaScript (ES6+) with React 18.x  
**Primary Dependencies**: React 18.x (UI/state), React Hooks for game state, optional: Redux for complex state if needed  
**Storage**: localStorage for bankroll/session persistence (no backend required for MVP)  
**Testing**: Vitest or Jest for unit tests, React Testing Library for component tests, manual acceptance testing against user stories  
**Target Platform**: Web browsers (Chrome, Firefox, Safari, Edge - desktop/tablet)  
**Project Type**: Single-page React application (SPA)  
**Performance Goals**: Game action <100ms response time (deal, hit, stand), hand calculation <10ms, deck shuffle <50ms  
**Constraints**: Runs entirely client-side (no server), no external API calls needed for MVP  
**Scale/Scope**: Single-player, single session; storage ~10KB per session (100+ hands worth of history)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

✅ **Specification-First Development**: PASS - Spec.md complete with 3 prioritized user stories, 16 functional requirements, 5 entities defined, 7 measurable success criteria  

✅ **Test-Driven Validation**: PASS - Test suite design will be created in Phase 1, TDD approach will be enforced during implementation (Phase 2)  

✅ **Planning and Task Breakdown**: IN PROGRESS - This plan documents full architecture; tasks.md will break into discrete units (Phase 2)  

✅ **Clarity and Documentation**: PASS - Specification provides clear acceptance scenarios, code structure plan defined below, documentation requirements identified  

✅ **Iterative Review and Validation**: PASS - Multi-stage review gates embedded: spec review (done), design review (this plan), implementation review (during coding), integration validation (acceptance testing)

## Project Structure

### Documentation (this feature)

```text
specs/001-blackjack-game/
├── plan.md              # This file
├── spec.md              # Feature specification
├── research.md          # Phase 0 output (dependencies, best practices, design decisions)
├── data-model.md        # Phase 1 output (entities, state schema, relationships)
├── quickstart.md        # Phase 1 output (development setup and running guide)
├── contracts/           # Phase 1 output (component API, game state shape, step-by-step demo)
├── checklists/
│   └── requirements.md   # Specification validation checklist
└── tasks.md             # Phase 2 output (implementation task breakdown by user story)
```

### Source Code (repository root)

```text
blackjack-game/
├── public/
│   └── index.html                 # Main HTML entry point
│
├── src/
│   ├── index.css                  # Global styles
│   ├── index.jsx                  # React entry point
│   │
│   ├── components/
│   │   ├── Game.jsx               # Main game container component
│   │   ├── BettingPhase.jsx        # Bet placement UI
│   │   ├── GameTable.jsx           # Game board display (dealer/player hands)
│   │   ├── Hand.jsx                # Single hand display component
│   │   ├── Card.jsx                # Individual card display
│   │   ├── Controls.jsx            # Hit/Stand/New Hand buttons
│   │   ├── GameResult.jsx          # Win/Loss/Push display
│   │   ├── Statistics.jsx          # Session stats view
│   │   └── Bankroll.jsx            # Current balance display
│   │
│   ├── hooks/
│   │   ├── useGameState.js         # Game state management (custom hook)
│   │   ├── useGameLogic.js         # Game mechanics (deal, hit, stand, winner calc)
│   │   └── usePersistence.js       # localStorage persistence
│   │
│   ├── services/
│   │   ├── cardService.js          # Card creation, deck management
│   │   ├── deckService.js          # Deck shuffling, dealing
│   │   ├── handService.js          # Hand value calculation, ace handling
│   │   ├── gameRulesService.js     # Winner determination, payout logic
│   │   └── storageService.js       # localStorage wrapper
│   │
│   ├── utils/
│   │   ├── constants.js            # Game constants (suits, ranks, payouts)
│   │   └── validators.js           # Input validation (bet amounts, etc.)
│   │
│   └── types/
│       └── game.js                 # JSDoc type definitions for game objects
│
├── tests/
│   ├── unit/
│   │   ├── cardService.test.js      # Card/deck operations
│   │   ├── handService.test.js      # Hand calculation logic
│   │   ├── gameRulesService.test.js # Winner determination, payouts
│   │   └── validators.test.js       # Input validation
│   │
│   ├── integration/
│   │   ├── gameFlow.test.js         # Full game loop (deal → action → resolve)
│   │   ├── betting.test.js          # Betting and payout mechanics
│   │   └── statistics.test.js       # Stats tracking across hands
│   │
│   └── contract/
│       ├── useGameState.test.js     # Hook contract (state shape, provided methods)
│       ├── components.test.js       # Component rendering and interactions
│       └── gameRulesService.test.js # Rule engine contract
│
├── package.json                   # Project dependencies and scripts
├── vite.config.js                 # Vite build configuration (or Create React App)
├── .env                           # Environment variables
└── README.md                      # Project documentation
```

**Structure Decision**: Selected single React SPA (Option 1) per project type. All game logic isolated in services (`cardService`, `handService`, `gameRulesService`) for testability. Custom hooks (`useGameState`, `useGameLogic`) manage React state and side effects. Components are presentation-focused and receive state/callbacks via props. Storage persists bankroll and hand history to localStorage without backend dependency.

## Complexity Tracking

No Constitution violations identified. All 5 core principles are satisfied without deviation:
- ✅ Spec-first development completed
- ✅ TDD approach will be enforced during implementation
- ✅ Plan establishes clear architecture and task structure
- ✅ Code organization supports clarity and documentation
- ✅ Review gates defined for all phases
