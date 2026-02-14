/**
 * useGameState.js
 * 
 * Main game state management hook.
 * Single source of truth for all game logic, bankroll, and player actions.
 * 
 * Reference: specs/001-blackjack-game/contracts/react-contracts.md
 */

import { useState, useCallback } from 'react'
import { createDeck } from '../services/cardService'
import { shuffle, dealCard, needsReshuffle } from '../services/deckService'
import { calculateHandValue, isBlackjack, isBust } from '../services/handService'
import { determineWinner, calculatePayout, shouldDealerHit } from '../services/gameRulesService'

const INITIAL_BANKROLL = 1000

/**
 * Hand object factory
 */
function createHand() {
  return {
    cards: [],
    value: 0,
    isBust: false,
    isBlackjack: false,
    status: null // 'stand', 'bust', etc.
  }
}

/**
 * Game object factory
 */
function createGame(betAmount, playerHand, dealerHand) {
  return {
    betAmount,
    playerHand,
    dealerHand,
    result: null, // 'playerWin', 'dealerWin', 'push', etc.
    payout: 0
  }
}

/**
 * Update hand value and status
 */
function updateHandStatus(hand) {
  hand.value = calculateHandValue(hand.cards)
  hand.isBust = isBust(hand.cards)
  hand.isBlackjack = isBlackjack(hand.cards)
  return hand
}

export function useGameState() {
  // Session-level persistent data
  const [bankroll, setBankroll] = useState(INITIAL_BANKROLL)
  const [initialBankroll, setInitialBankroll] = useState(INITIAL_BANKROLL)
  const [games, setGames] = useState([])
  const [statistics, setStatistics] = useState({
    handsPlayed: 0,
    wins: 0,
    losses: 0,
    pushes: 0,
    totalWinnings: 0,
    winRate: 0,
    averageBet: 0
  })

  // Current game state
  const [currentGame, setCurrentGame] = useState(null)
  const [deck, setDeck] = useState(() => {
    const newDeck = createDeck()
    shuffle(newDeck)
    return newDeck
  })

  // UI/Phase
  const [gamePhase, setGamePhase] = useState('betting') // 'betting', 'dealing', 'playerTurn', 'dealerTurn', 'complete'
  const [isDealing, setIsDealing] = useState(false)
  const [selectedBetAmount, setSelectedBetAmount] = useState(0)
  const [errorMessage, setErrorMessage] = useState(null)

  // Validate bet
  const validateBet = useCallback((amount) => {
    if (!Number.isInteger(amount)) {
      throw new Error('Bet amount must be an integer')
    }
    if (amount <= 0) {
      throw new Error('Bet amount must be positive')
    }
    if (amount > bankroll) {
      throw new Error('Bet exceeds bankroll')
    }
    return true
  }, [bankroll])

  // Place bet - start new hand
  const placeBet = useCallback(
    (amount) => {
      try {
        validateBet(amount)
        setErrorMessage(null)

        // Deduct from bankroll
        const newBankroll = bankroll - amount

        // Create game with initial hands
        const playerHand = createHand()
        const dealerHand = createHand()

        // Deal 2 cards to each
        const card1 = dealCard(deck)
        const card2 = dealCard(deck)
        playerHand.cards = [card1, card2]

        const dealerCard1 = dealCard(deck)
        const dealerCard2 = dealCard(deck)
        dealerHand.cards = [dealerCard1, dealerCard2]

        // Update hand values
        updateHandStatus(playerHand)
        updateHandStatus(dealerHand)

        // Create game object
        const newGame = createGame(amount, playerHand, dealerHand)

        // Mark player as blackjack if applicable
        if (playerHand.isBlackjack && dealerCard1.rank !== 'Ace' && dealerCard1.value !== 10) {
          // Quick check - dealer not showing potential blackjack
          // Will be re-evaluated during dealer play
        }

        setBankroll(newBankroll)
        setCurrentGame(newGame)
        setGamePhase('playerTurn')
        setIsDealing(false)
      } catch (error) {
        setErrorMessage(error.message)
        throw error
      }
    },
    [bankroll, deck, validateBet]
  )

  // Stand - end player turn, start dealer play
  const stand = useCallback(() => {
    if (!currentGame) return

    // Create updated game object instead of mutating
    const updatedGame = { ...currentGame }
    updatedGame.playerHand = { ...updatedGame.playerHand }
    updatedGame.dealerHand = { ...updatedGame.dealerHand }

    updatedGame.playerHand.status = 'stand'

    // Play dealer hand
    while (shouldDealerHit(updatedGame.dealerHand.value)) {
      const newCard = dealCard(deck)
      updatedGame.dealerHand.cards.push(newCard)
      updateHandStatus(updatedGame.dealerHand)
    }

    // Dealer auto-bust check
    if (isBust(updatedGame.dealerHand.cards)) {
      updatedGame.dealerHand.status = 'bust'
    } else {
      updatedGame.dealerHand.status = 'stand'
    }

    // Determine winner
    const result = determineWinner(
      updatedGame.playerHand.value,
      updatedGame.dealerHand.value,
      updatedGame.playerHand.isBust,
      updatedGame.dealerHand.isBust
    )

    const payout = calculatePayout(updatedGame.betAmount, result, updatedGame.playerHand.isBlackjack)

    updatedGame.result = result
    updatedGame.payout = payout

    // Update bankroll with payout
    setBankroll((prev) => prev + payout)

    // Update statistics
    setStatistics((prev) => {
      const updated = { ...prev }
      updated.handsPlayed += 1
      updated.totalWinnings += payout

      if (result === 'playerWin' || result === 'dealerBust') {
        updated.wins += 1
      } else if (result === 'playerBust' || result === 'dealerWin') {
        updated.losses += 1
      } else if (result === 'push') {
        updated.pushes += 1
      }

      // Calculate win rate and average bet
      updated.winRate = updated.handsPlayed > 0 ? updated.wins / updated.handsPlayed : 0
      updated.averageBet = updated.handsPlayed > 0 ? 0 : 0 // Can be enhanced

      return updated
    })

    setCurrentGame(updatedGame)
    setGamePhase('complete')
  }, [currentGame, deck])

  // Hit - add card to player hand
  const hit = useCallback(() => {
    if (gamePhase !== 'playerTurn' || !currentGame) return

    const card = dealCard(deck)
    const updatedGame = { ...currentGame }
    updatedGame.playerHand = { ...updatedGame.playerHand }
    updatedGame.playerHand.cards = [...updatedGame.playerHand.cards, card]
    updateHandStatus(updatedGame.playerHand)

    setCurrentGame(updatedGame)

    // Check for bust or auto-stand at max cards (optional 5-card limit)
    if (updatedGame.playerHand.isBust || updatedGame.playerHand.cards.length >= 5) {
      // Auto-stand if bust (use queueMicrotask so it works with act() in tests)
      if (typeof queueMicrotask !== 'undefined') {
        queueMicrotask(() => {
          stand()
        })
      } else {
        // Fallback for environments without queueMicrotask
        Promise.resolve().then(() => {
          stand()
        })
      }
    }
  }, [gamePhase, currentGame, deck, stand])

  // New hand - reset for next game
  const newHand = useCallback(() => {
    if (!currentGame) return

    // Archive game
    setGames((prev) => [...prev, currentGame])

    // Check if reshuffle needed
    if (needsReshuffle(deck)) {
      const newDeck = createDeck()
      shuffle(newDeck)
      setDeck(newDeck)
    }

    // Reset for next game
    setCurrentGame(null)
    setGamePhase('betting')
    setSelectedBetAmount(0)
  }, [currentGame, deck])

  // Restart session
  const restartSession = useCallback((initialAmount = INITIAL_BANKROLL) => {
    setBankroll(initialAmount)
    setInitialBankroll(initialAmount)
    setGames([])
    setStatistics({
      handsPlayed: 0,
      wins: 0,
      losses: 0,
      pushes: 0,
      totalWinnings: 0,
      winRate: 0,
      averageBet: 0
    })
    setCurrentGame(null)
    setGamePhase('betting')
    setSelectedBetAmount(0)

    const newDeck = createDeck()
    shuffle(newDeck)
    setDeck(newDeck)
  }, [])

  return {
    state: {
      bankroll,
      initialBankroll,
      games,
      statistics,
      currentGame,
      deck,
      gamePhase,
      isDealing,
      selectedBetAmount,
      errorMessage
    },
    placeBet,
    hit,
    stand,
    newHand,
    restartSession
  }
}
