import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { saveSession, loadSession, deleteSession } from '../../src/services/storageService'

/**
 * storageService Contract Tests
 * 
 * Tests localStorage abstraction for session persistence.
 * Save/load/delete operations with JSON serialization.
 * 
 * Reference: specs/001-blackjack-game/contracts/service-contracts.md
 */

describe('storageService', () => {
  const mockSessionId = 'test-session-123'
  const mockSessionData = {
    bankroll: 1000,
    hands: [],
    stats: {
      wins: 5,
      losses: 3,
      pushes: 1,
      totalHands: 9
    }
  }

  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear()
  })

  afterEach(() => {
    // Clean up after each test
    localStorage.clear()
  })

  describe('saveSession(sessionId, sessionData)', () => {
    it('saves session to localStorage', () => {
      saveSession(mockSessionId, mockSessionData)
      const stored = localStorage.getItem(`blackjack_session_${mockSessionId}`)
      expect(stored).toBeTruthy()
    })

    it('stores data under blackjack_session_[sessionId] key', () => {
      saveSession(mockSessionId, mockSessionData)
      const key = `blackjack_session_${mockSessionId}`
      expect(localStorage.getItem(key)).toBeTruthy()
    })

    it('converts object to JSON string', () => {
      saveSession(mockSessionId, mockSessionData)
      const stored = localStorage.getItem(`blackjack_session_${mockSessionId}`)
      const parsed = JSON.parse(stored)
      expect(parsed).toEqual(mockSessionData)
    })

    it('preserves all session data properties', () => {
      saveSession(mockSessionId, mockSessionData)
      const stored = localStorage.getItem(`blackjack_session_${mockSessionId}`)
      const parsed = JSON.parse(stored)
      expect(parsed.bankroll).toBe(mockSessionData.bankroll)
      expect(parsed.stats).toEqual(mockSessionData.stats)
    })

    it('overwrites existing session with same ID', () => {
      const firstData = { bankroll: 500 }
      const secondData = { bankroll: 1500 }

      saveSession(mockSessionId, firstData)
      expect(JSON.parse(localStorage.getItem(`blackjack_session_${mockSessionId}`)).bankroll).toBe(500)

      saveSession(mockSessionId, secondData)
      expect(JSON.parse(localStorage.getItem(`blackjack_session_${mockSessionId}`)).bankroll).toBe(1500)
    })

    it('handles complex nested objects', () => {
      const complexData = {
        hands: [
          { id: 1, cards: ['H-A', 'D-K'], value: 21 },
          { id: 2, cards: ['S-5', 'C-7'], value: 12 }
        ],
        stats: {
          session: { wins: 5, losses: 3 },
          total: { wins: 50, losses: 40 }
        }
      }

      saveSession(mockSessionId, complexData)
      const stored = localStorage.getItem(`blackjack_session_${mockSessionId}`)
      const parsed = JSON.parse(stored)

      expect(parsed.hands.length).toBe(2)
      expect(parsed.hands[0].value).toBe(21)
      expect(parsed.stats.total.wins).toBe(50)
    })
  })

  describe('loadSession(sessionId)', () => {
    it('returns null if session does not exist', () => {
      const result = loadSession('non-existent-id')
      expect(result).toBeNull()
    })

    it('returns parsed session data if exists', () => {
      saveSession(mockSessionId, mockSessionData)
      const loaded = loadSession(mockSessionId)
      expect(loaded).toEqual(mockSessionData)
    })

    it('parses JSON string back to object', () => {
      saveSession(mockSessionId, mockSessionData)
      const loaded = loadSession(mockSessionId)
      expect(typeof loaded).toBe('object')
      expect(loaded.bankroll).toBe(1000)
    })

    it('retrieves correct session data among multiple sessions', () => {
      const session1 = { bankroll: 500 }
      const session2 = { bankroll: 1000 }

      saveSession('session-1', session1)
      saveSession('session-2', session2)

      const loaded1 = loadSession('session-1')
      const loaded2 = loadSession('session-2')

      expect(loaded1.bankroll).toBe(500)
      expect(loaded2.bankroll).toBe(1000)
    })

    it('returns null for deleted session', () => {
      saveSession(mockSessionId, mockSessionData)
      deleteSession(mockSessionId)
      const loaded = loadSession(mockSessionId)
      expect(loaded).toBeNull()
    })

    it('handles complex nested objects correctly', () => {
      const complexData = {
        hands: [{ id: 1, value: 21 }],
        stats: { wins: 5 }
      }

      saveSession(mockSessionId, complexData)
      const loaded = loadSession(mockSessionId)

      expect(loaded.hands[0].id).toBe(1)
      expect(loaded.stats.wins).toBe(5)
    })
  })

  describe('deleteSession(sessionId)', () => {
    it('removes session from localStorage', () => {
      saveSession(mockSessionId, mockSessionData)
      expect(localStorage.getItem(`blackjack_session_${mockSessionId}`)).toBeTruthy()

      deleteSession(mockSessionId)
      expect(localStorage.getItem(`blackjack_session_${mockSessionId}`)).toBeNull()
    })

    it('subsequent load returns null', () => {
      saveSession(mockSessionId, mockSessionData)
      deleteSession(mockSessionId)
      const loaded = loadSession(mockSessionId)
      expect(loaded).toBeNull()
    })

    it('deletes correct session among multiple', () => {
      const session1 = { bankroll: 500 }
      const session2 = { bankroll: 1000 }

      saveSession('session-1', session1)
      saveSession('session-2', session2)

      deleteSession('session-1')

      expect(loadSession('session-1')).toBeNull()
      expect(loadSession('session-2')).toEqual(session2)
    })

    it('handles deleting non-existent session without error', () => {
      expect(() => deleteSession('non-existent')).not.toThrow()
    })

    it('uses correct key format for deletion', () => {
      saveSession(mockSessionId, mockSessionData)
      const key = `blackjack_session_${mockSessionId}`

      deleteSession(mockSessionId)
      expect(localStorage.getItem(key)).toBeNull()
    })
  })

  describe('integration scenarios', () => {
    it('save → load → modify → save → load cycle', () => {
      const initial = { value: 100 }
      saveSession(mockSessionId, initial)

      let loaded = loadSession(mockSessionId)
      expect(loaded.value).toBe(100)

      loaded.value = 200
      saveSession(mockSessionId, loaded)

      loaded = loadSession(mockSessionId)
      expect(loaded.value).toBe(200)
    })

    it('handles session persistence across multiple reads', () => {
      saveSession(mockSessionId, mockSessionData)

      const load1 = loadSession(mockSessionId)
      const load2 = loadSession(mockSessionId)

      expect(load1).toEqual(load2)
      expect(load1).toEqual(mockSessionData)
    })

    it('multiple sessions remain independent', () => {
      const data1 = { bankroll: 100, hands: 5 }
      const data2 = { bankroll: 200, hands: 10 }

      saveSession('session-1', data1)
      saveSession('session-2', data2)

      const loaded1 = loadSession('session-1')
      const loaded2 = loadSession('session-2')

      expect(loaded1.bankroll).toBe(100)
      expect(loaded2.bankroll).toBe(200)
      expect(loaded1.hands).toBe(5)
      expect(loaded2.hands).toBe(10)
    })
  })
})
