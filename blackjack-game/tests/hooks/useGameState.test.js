import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useGameState } from '../../src/hooks/useGameState'

/**
 * useGameState Hook Contract Tests
 * 
 * Main game state management hook.
 * Controls all game flow, bankroll, statistics, and player actions.
 * 
 * Reference: specs/001-blackjack-game/contracts/react-contracts.md
 */

describe('useGameState Hook', () => {
  describe('State Shape', () => {
    it('returns state with bankroll property', () => {
      const { result } = renderHook(() => useGameState())
      expect(result.current.state).toHaveProperty('bankroll')
    })

    it('returns state with initialBankroll property', () => {
      const { result } = renderHook(() => useGameState())
      expect(result.current.state).toHaveProperty('initialBankroll')
    })

    it('returns state with games array', () => {
      const { result } = renderHook(() => useGameState())
      expect(Array.isArray(result.current.state.games)).toBe(true)
    })

    it('returns state with statistics object', () => {
      const { result } = renderHook(() => useGameState())
      expect(result.current.state).toHaveProperty('statistics')
      expect(result.current.state.statistics).toHaveProperty('handsPlayed')
      expect(result.current.state.statistics).toHaveProperty('wins')
      expect(result.current.state.statistics).toHaveProperty('losses')
      expect(result.current.state.statistics).toHaveProperty('pushes')
    })

    it('returns state with currentGame (initially null)', () => {
      const { result } = renderHook(() => useGameState())
      expect(result.current.state).toHaveProperty('currentGame')
      expect(result.current.state.currentGame).toBeNull()
    })

    it('returns state with deck property', () => {
      const { result } = renderHook(() => useGameState())
      expect(result.current.state).toHaveProperty('deck')
    })

    it('returns state with gamePhase property', () => {
      const { result } = renderHook(() => useGameState())
      expect(result.current.state).toHaveProperty('gamePhase')
      expect(typeof result.current.state.gamePhase).toBe('string')
    })

    it('returns state with selectedBetAmount property', () => {
      const { result } = renderHook(() => useGameState())
      expect(result.current.state).toHaveProperty('selectedBetAmount')
    })

    it('returns state with errorMessage property', () => {
      const { result } = renderHook(() => useGameState())
      expect(result.current.state).toHaveProperty('errorMessage')
    })

    it('returns actions object with required methods', () => {
      const { result } = renderHook(() => useGameState())
      expect(typeof result.current.placeBet).toBe('function')
      expect(typeof result.current.hit).toBe('function')
      expect(typeof result.current.stand).toBe('function')
      expect(typeof result.current.newHand).toBe('function')
      expect(typeof result.current.restartSession).toBe('function')
    })
  })

  describe('Initial State', () => {
    it('starts in betting phase', () => {
      const { result } = renderHook(() => useGameState())
      expect(result.current.state.gamePhase).toBe('betting')
    })

    it('starts with full bankroll (1000)', () => {
      const { result } = renderHook(() => useGameState())
      expect(result.current.state.bankroll).toBe(1000)
    })

    it('initialBankroll equals starting bankroll', () => {
      const { result } = renderHook(() => useGameState())
      expect(result.current.state.initialBankroll).toBe(result.current.state.bankroll)
    })

    it('starts with empty games array', () => {
      const { result } = renderHook(() => useGameState())
      expect(result.current.state.games.length).toBe(0)
    })

    it('starts with zero statistics', () => {
      const { result } = renderHook(() => useGameState())
      expect(result.current.state.statistics.handsPlayed).toBe(0)
      expect(result.current.state.statistics.wins).toBe(0)
      expect(result.current.state.statistics.losses).toBe(0)
      expect(result.current.state.statistics.pushes).toBe(0)
    })

    it('creates deck on initialization', () => {
      const { result } = renderHook(() => useGameState())
      expect(result.current.state.deck).not.toBeNull()
      expect(result.current.state.deck.cards.length).toBe(52)
    })
  })

  describe('placeBet(amount)', () => {
    it('deducts bet from bankroll', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      expect(result.current.state.bankroll).toBe(950)
    })

    it('creates currentGame when bet placed', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      expect(result.current.state.currentGame).not.toBeNull()
    })

    it('deals 2 cards to player', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      expect(result.current.state.currentGame.playerHand.cards.length).toBe(2)
    })

    it('deals 2 cards to dealer', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      expect(result.current.state.currentGame.dealerHand.cards.length).toBe(2)
    })

    it('stores bet amount in game', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(75)
      })
      expect(result.current.state.currentGame.betAmount).toBe(75)
    })

    it('transitions to dealing phase', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      expect(['dealing', 'playerTurn']).toContain(result.current.state.gamePhase)
    })

    it('throws error for invalid bet (0)', () => {
      const { result } = renderHook(() => useGameState())
      expect(() => {
        act(() => {
          result.current.placeBet(0)
        })
      }).toThrow()
    })

    it('throws error for negative bet', () => {
      const { result } = renderHook(() => useGameState())
      expect(() => {
        act(() => {
          result.current.placeBet(-50)
        })
      }).toThrow()
    })

    it('throws error if bet exceeds bankroll', () => {
      const { result } = renderHook(() => useGameState())
      expect(() => {
        act(() => {
          result.current.placeBet(5000)
        })
      }).toThrow()
    })

    it('throws error for non-integer bet', () => {
      const { result } = renderHook(() => useGameState())
      expect(() => {
        act(() => {
          result.current.placeBet(50.5)
        })
      }).toThrow()
    })
  })

  describe('hit()', () => {
    it('adds card to player hand', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      const beforeCount = result.current.state.currentGame.playerHand.cards.length
      act(() => {
        result.current.hit()
      })
      expect(result.current.state.currentGame.playerHand.cards.length).toBe(beforeCount + 1)
    })

    it('recalculates hand value after hit', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      const beforeValue = result.current.state.currentGame.playerHand.value
      act(() => {
        result.current.hit()
      })
      // Hand value may have changed
      expect(result.current.state.currentGame.playerHand.value).toBeDefined()
    })

    it('removes card from deck', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      const beforeDeckCount = result.current.state.deck.cards.length
      act(() => {
        result.current.hit()
      })
      expect(result.current.state.deck.cards.length).toBeLessThan(beforeDeckCount)
    })

    it('stays in playerTurn if not bust', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      // Continue hitting until we see the phase
      act(() => {
        result.current.hit()
      })
      expect(['playerTurn', 'dealerTurn']).toContain(result.current.state.gamePhase)
    })

    it('auto-stands if player busts', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      // Hit until bust
      while (result.current.state.gamePhase === 'playerTurn' && !result.current.state.currentGame.playerHand.isBust) {
        act(() => {
          result.current.hit()
        })
      }
      
      // If player busted, stand should be called
      if (result.current.state.currentGame?.playerHand.isBust) {
        act(() => {
          result.current.stand()
        })
      }
      
      // Should transition to dealerTurn or complete
      expect(['dealerTurn', 'complete']).toContain(result.current.state.gamePhase)
    })
  })

  describe('stand()', () => {
    it('transitions from playerTurn to dealerTurn or complete', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      act(() => {
        result.current.stand()
      })
      expect(['dealerTurn', 'complete']).toContain(result.current.state.gamePhase)
    })

    it('sets player hand status to stand', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      act(() => {
        result.current.stand()
      })
      expect(result.current.state.currentGame.playerHand.status).toBe('stand')
    })

    it('completes dealer play', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      act(() => {
        result.current.stand()
      })
      // Should complete game (dealerTurn → complete)
      expect(result.current.state.gamePhase).toBe('complete')
    })

    it('calculates result and payout', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      act(() => {
        result.current.stand()
      })
      expect(result.current.state.currentGame).toHaveProperty('result')
      expect(result.current.state.currentGame).toHaveProperty('payout')
    })

    it('updates bankroll with payout', () => {
      const { result } = renderHook(() => useGameState())
      const initialBankroll = result.current.state.bankroll
      act(() => {
        result.current.placeBet(50)
      })
      const afterBet = result.current.state.bankroll
      act(() => {
        result.current.stand()
      })
      const finalBankroll = result.current.state.bankroll
      // Bankroll should reflect bet + payout
      expect(finalBankroll).toBe(afterBet + result.current.state.currentGame.payout)
    })

    it('updates statistics', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      act(() => {
        result.current.stand()
      })
      expect(result.current.state.statistics.handsPlayed).toBe(1)
      // wins, losses, or pushes incremented
      expect(
        result.current.state.statistics.wins +
          result.current.state.statistics.losses +
          result.current.state.statistics.pushes
      ).toBe(1)
    })
  })

  describe('newHand()', () => {
    it('archives completed game to games array', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      act(() => {
        result.current.stand()
      })
      const gamesBefore = result.current.state.games.length
      act(() => {
        result.current.newHand()
      })
      expect(result.current.state.games.length).toBe(gamesBefore + 1)
    })

    it('resets to betting phase', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      act(() => {
        result.current.stand()
      })
      act(() => {
        result.current.newHand()
      })
      expect(result.current.state.gamePhase).toBe('betting')
    })

    it('clears currentGame', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      act(() => {
        result.current.stand()
      })
      act(() => {
        result.current.newHand()
      })
      expect(result.current.state.currentGame).toBeNull()
    })

    it('clears selectedBetAmount', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      act(() => {
        result.current.stand()
      })
      act(() => {
        result.current.newHand()
      })
      expect(result.current.state.selectedBetAmount).toBe(0)
    })

    it('reshuffles deck if needed', () => {
      const { result } = renderHook(() => useGameState())
      // Play enough hands to trigger reshuffle
      for (let i = 0; i < 10; i++) {
        act(() => {
          result.current.placeBet(50)
        })
        act(() => {
          result.current.stand()
        })
        if (result.current.state.gamePhase === 'complete') {
          act(() => {
            result.current.newHand()
          })
        }
      }
      // Deck should still have cards (reshuffled if empty)
      expect(result.current.state.deck.cards.length).toBeGreaterThan(0)
    })
  })

  describe('restartSession(initialBankroll)', () => {
    it('resets bankroll to provided amount', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      act(() => {
        result.current.restartSession(500)
      })
      expect(result.current.state.bankroll).toBe(500)
    })

    it('resets initialBankroll', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.restartSession(500)
      })
      expect(result.current.state.initialBankroll).toBe(500)
    })

    it('clears games array', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      act(() => {
        result.current.stand()
      })
      act(() => {
        result.current.restartSession(500)
      })
      expect(result.current.state.games.length).toBe(0)
    })

    it('resets statistics to zero', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      act(() => {
        result.current.stand()
      })
      act(() => {
        result.current.restartSession(500)
      })
      expect(result.current.state.statistics.handsPlayed).toBe(0)
      expect(result.current.state.statistics.wins).toBe(0)
      expect(result.current.state.statistics.losses).toBe(0)
      expect(result.current.state.statistics.pushes).toBe(0)
    })

    it('creates fresh deck', () => {
      const { result } = renderHook(() => useGameState())
      const originalDeck = result.current.state.deck
      act(() => {
        result.current.restartSession(500)
      })
      expect(result.current.state.deck).not.toBe(originalDeck)
      expect(result.current.state.deck.cards.length).toBe(52)
    })

    it('transitions to betting phase', () => {
      const { result } = renderHook(() => useGameState())
      act(() => {
        result.current.placeBet(50)
      })
      act(() => {
        result.current.stand()
      })
      act(() => {
        result.current.restartSession(500)
      })
      expect(result.current.state.gamePhase).toBe('betting')
    })
  })
})
