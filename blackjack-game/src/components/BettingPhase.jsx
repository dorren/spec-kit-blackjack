/**
 * BettingPhase.jsx
 * 
 * Betting form component.
 * Handles player bet input and validation.
 * 
 * Reference: specs/001-blackjack-game/contracts/react-contracts.md
 */

import { useState } from 'react'
import '../styles/BettingPhase.css'

const PRESET_BETS = [25, 50, 100]

export default function BettingPhase({ onBet, maxBet = 1000 }) {
  const [betInput, setBetInput] = useState('')
  const [error, setError] = useState('')

  const handleInputChange = (e) => {
    const value = e.target.value
    setBetInput(value)
    setError('')
  }

  const handlePresetBet = (amount) => {
    if (amount <= maxBet) {
      setBetInput(amount.toString())
      setError('')
    } else {
      setError(`Preset bet of $${amount} exceeds your bankroll`)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const amount = parseInt(betInput, 10)

    // Validate
    if (!betInput || betInput.trim() === '') {
      setError('Please enter a bet amount')
      return
    }

    if (isNaN(amount)) {
      setError('Bet must be a number')
      return
    }

    if (amount <= 0) {
      setError('Bet must be greater than 0')
      return
    }

    if (amount > maxBet) {
      setError(`Bet cannot exceed your bankroll of $${maxBet}`)
      return
    }

    try {
      onBet(amount)
      setBetInput('')
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  const isSubmitDisabled = !betInput || betInput.trim() === '' || parseInt(betInput, 10) <= 0 || parseInt(betInput, 10) > maxBet

  return (
    <div className="betting-phase">
      <h2>Place Your Bet</h2>
      
      <div className="bankroll-info">
        Available: <span className="amount">${maxBet}</span>
      </div>

      <form onSubmit={handleSubmit} className="betting-form">
        <div className="input-group">
          <label htmlFor="bet-input">Bet Amount:</label>
          <input
            id="bet-input"
            type="number"
            value={betInput}
            onChange={handleInputChange}
            placeholder="Enter bet amount"
            min="1"
            max={maxBet}
            className="bet-input"
          />
        </div>

        <div className="preset-buttons">
          {PRESET_BETS.map((preset) => (
            <button
              key={preset}
              type="button"
              className="preset-button"
              onClick={() => handlePresetBet(preset)}
              disabled={preset > maxBet}
            >
              ${preset}
            </button>
          ))}
        </div>

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="submit-button"
          disabled={isSubmitDisabled}
        >
          Deal
        </button>
      </form>
    </div>
  )
}
