import { describe, it, expect } from 'vitest'
import { determineWinner, calculatePayout, shouldDealerHit } from '../../src/services/gameRulesService'

/**
 * gameRulesService Contract Tests
 * 
 * Tests winner determination logic, payout calculation, and dealer AI.
 * Bust/no-bust scenarios, close calls, blackjack multiplier, dealer strategy.
 * 
 * Reference: specs/001-blackjack-game/contracts/service-contracts.md
 */

describe('gameRulesService', () => {
  describe('determineWinner(playerValue, dealerValue, playerBust, dealerBust)', () => {
    describe('bust scenarios', () => {
      it('returns playerBust if player > 21', () => {
        expect(determineWinner(25, 18, true, false)).toBe('playerBust')
      })

      it('returns playerBust even if dealer also busted', () => {
        expect(determineWinner(25, 25, true, true)).toBe('playerBust')
      })

      it('returns playerBust for any value > 21', () => {
        expect(determineWinner(22, 19, true, false)).toBe('playerBust')
      })

      it('returns dealerBust if dealer > 21 and player did not', () => {
        expect(determineWinner(19, 25, false, true)).toBe('dealerBust')
      })

      it('returns dealerBust if dealer > 21 with high player value', () => {
        expect(determineWinner(20, 25, false, true)).toBe('dealerBust')
      })

      it('returns dealerBust for dealer 22+', () => {
        expect(determineWinner(19, 22, false, true)).toBe('dealerBust')
      })
    })

    describe('no bust scenarios', () => {
      it('returns playerWin if player closer to 21', () => {
        expect(determineWinner(20, 17, false, false)).toBe('playerWin')
      })

      it('returns playerWin for 21 vs 20', () => {
        expect(determineWinner(21, 20, false, false)).toBe('playerWin')
      })

      it('returns playerWin for 19 vs 18', () => {
        expect(determineWinner(19, 18, false, false)).toBe('playerWin')
      })

      it('returns dealerWin if dealer closer to 21', () => {
        expect(determineWinner(18, 20, false, false)).toBe('dealerWin')
      })

      it('returns dealerWin for 17 vs 19', () => {
        expect(determineWinner(17, 19, false, false)).toBe('dealerWin')
      })

      it('returns dealerWin for 10 vs 15', () => {
        expect(determineWinner(10, 15, false, false)).toBe('dealerWin')
      })

      it('returns push if same value (18 vs 18)', () => {
        expect(determineWinner(18, 18, false, false)).toBe('push')
      })

      it('returns push for 21 vs 21', () => {
        expect(determineWinner(21, 21, false, false)).toBe('push')
      })

      it('returns push for 20 vs 20', () => {
        expect(determineWinner(20, 20, false, false)).toBe('push')
      })

      it('returns push for low hands (5 vs 5)', () => {
        expect(determineWinner(5, 5, false, false)).toBe('push')
      })
    })

    describe('edge cases', () => {
      it('player 21 vs dealer 20 = playerWin', () => {
        expect(determineWinner(21, 20, false, false)).toBe('playerWin')
      })

      it('player 17 vs dealer 17 = push', () => {
        expect(determineWinner(17, 17, false, false)).toBe('push')
      })

      it('player 1 vs dealer 20 = dealerWin', () => {
        expect(determineWinner(1, 20, false, false)).toBe('dealerWin')
      })

      it('player 0 vs dealer 0 = push', () => {
        expect(determineWinner(0, 0, false, false)).toBe('push')
      })
    })
  })

  describe('calculatePayout(bet, result, isPlayerBlackjack)', () => {
    describe('loss payouts', () => {
      it('returns -bet for playerBust', () => {
        expect(calculatePayout(50, 'playerBust', false)).toBe(-50)
      })

      it('returns -bet for dealerWin', () => {
        expect(calculatePayout(50, 'dealerWin', false)).toBe(-50)
      })

      it('returns -100 for playerBust with 100 bet', () => {
        expect(calculatePayout(100, 'playerBust', false)).toBe(-100)
      })

      it('returns -25 for dealerWin with 25 bet', () => {
        expect(calculatePayout(25, 'dealerWin', false)).toBe(-25)
      })
    })

    describe('regular win payouts (1:1)', () => {
      it('returns +bet for playerWin without blackjack', () => {
        expect(calculatePayout(50, 'playerWin', false)).toBe(50)
      })

      it('returns +bet for dealerBust', () => {
        expect(calculatePayout(50, 'dealerBust', false)).toBe(50)
      })

      it('returns +100 for playerWin with 100 bet', () => {
        expect(calculatePayout(100, 'playerWin', false)).toBe(100)
      })

      it('returns +25 for dealerBust with 25 bet', () => {
        expect(calculatePayout(25, 'dealerBust', false)).toBe(25)
      })
    })

    describe('blackjack payouts (1.5:1)', () => {
      it('returns +1.5*bet for playerWin with blackjack', () => {
        expect(calculatePayout(50, 'playerWin', true)).toBe(75)
      })

      it('returns +1.5*bet for dealerBust with blackjack', () => {
        expect(calculatePayout(50, 'dealerBust', true)).toBe(75)
      })

      it('returns 150 for playerWin blackjack with 100 bet', () => {
        expect(calculatePayout(100, 'playerWin', true)).toBe(150)
      })

      it('returns 75 for dealerBust blackjack with 50 bet', () => {
        expect(calculatePayout(50, 'dealerBust', true)).toBe(75)
      })

      it('returns 112.5 for playerWin blackjack with 75 bet', () => {
        expect(calculatePayout(75, 'playerWin', true)).toBeCloseTo(112.5)
      })
    })

    describe('push payouts (0)', () => {
      it('returns 0 for push regardless of bet', () => {
        expect(calculatePayout(50, 'push', false)).toBe(0)
      })

      it('returns 0 for push with large bet', () => {
        expect(calculatePayout(500, 'push', false)).toBe(0)
      })

      it('returns 0 for push with blackjack', () => {
        expect(calculatePayout(50, 'push', true)).toBe(0)
      })
    })

    describe('edge cases', () => {
      it('blackjack flag does not affect loss payouts', () => {
        const loss1 = calculatePayout(50, 'playerBust', false)
        const loss2 = calculatePayout(50, 'playerBust', true)
        expect(loss1).toBe(loss2)
        expect(loss1).toBe(-50)
      })

      it('blackjack flag does not affect push', () => {
        const push1 = calculatePayout(50, 'push', false)
        const push2 = calculatePayout(50, 'push', true)
        expect(push1).toBe(0)
        expect(push2).toBe(0)
      })

      it('high bet amounts scale correctly', () => {
        expect(calculatePayout(1000, 'playerWin', false)).toBe(1000)
        expect(calculatePayout(1000, 'playerWin', true)).toBe(1500)
      })

      it('low bet amounts work correctly', () => {
        expect(calculatePayout(1, 'playerWin', false)).toBe(1)
        expect(calculatePayout(1, 'playerWin', true)).toBe(1.5)
      })
    })
  })

  describe('shouldDealerHit(dealerValue)', () => {
    describe('dealer hits (< 17)', () => {
      it('returns true for 16', () => {
        expect(shouldDealerHit(16)).toBe(true)
      })

      it('returns true for 15', () => {
        expect(shouldDealerHit(15)).toBe(true)
      })

      it('returns true for low values (5, 10)', () => {
        expect(shouldDealerHit(5)).toBe(true)
        expect(shouldDealerHit(10)).toBe(true)
      })

      it('returns true for 1 (soft Ace)', () => {
        expect(shouldDealerHit(1)).toBe(true)
      })
    })

    describe('dealer stands (>= 17)', () => {
      it('returns false for 17', () => {
        expect(shouldDealerHit(17)).toBe(false)
      })

      it('returns false for 18', () => {
        expect(shouldDealerHit(18)).toBe(false)
      })

      it('returns false for 21', () => {
        expect(shouldDealerHit(21)).toBe(false)
      })

      it('returns false for 19, 20', () => {
        expect(shouldDealerHit(19)).toBe(false)
        expect(shouldDealerHit(20)).toBe(false)
      })
    })

    describe('edge cases', () => {
      it('boundary: 16 hits, 17 stands', () => {
        expect(shouldDealerHit(16)).toBe(true)
        expect(shouldDealerHit(17)).toBe(false)
      })

      it('soft 17 stands (treated same as hard 17)', () => {
        expect(shouldDealerHit(17)).toBe(false)
      })
    })
  })
})
