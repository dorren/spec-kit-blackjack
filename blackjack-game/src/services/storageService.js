/**
 * storageService.js
 * 
 * Abstracts localStorage operations for session persistence.
 * Handles JSON serialization/deserialization transparently.
 * 
 * Reference: specs/001-blackjack-game/contracts/service-contracts.md
 */

/**
 * Key prefix for all blackjack sessions.
 * @type {string}
 */
const SESSION_KEY_PREFIX = 'blackjack_session_'

/**
 * Saves session data to localStorage.
 * 
 * @param {string} sessionId - Unique session identifier
 * @param {Object} sessionData - Complete game session data
 * @returns {void}
 */
export function saveSession(sessionId, sessionData) {
  const key = `${SESSION_KEY_PREFIX}${sessionId}`
  const jsonString = JSON.stringify(sessionData)
  localStorage.setItem(key, jsonString)
}

/**
 * Loads session data from localStorage.
 * 
 * @param {string} sessionId - Unique session identifier
 * @returns {Object|null} Parsed session data, or null if not found
 */
export function loadSession(sessionId) {
  const key = `${SESSION_KEY_PREFIX}${sessionId}`
  const jsonString = localStorage.getItem(key)

  if (jsonString === null) {
    return null
  }

  return JSON.parse(jsonString)
}

/**
 * Deletes session data from localStorage.
 * 
 * @param {string} sessionId - Unique session identifier
 * @returns {void}
 */
export function deleteSession(sessionId) {
  const key = `${SESSION_KEY_PREFIX}${sessionId}`
  localStorage.removeItem(key)
}
