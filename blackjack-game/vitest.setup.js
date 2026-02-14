/* eslint-disable no-undef */
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

// Cleanup after each test
afterEach(() => {
  cleanup()
})

// Mock localStorage for testing with actual storage functionality
const localStorageData = {}
const localStorageMock = {
  getItem: vi.fn((key) => {
    return localStorageData[key] || null
  }),
  setItem: vi.fn((key, value) => {
    localStorageData[key] = value
  }),
  removeItem: vi.fn((key) => {
    delete localStorageData[key]
  }),
  clear: vi.fn(() => {
    for (const key in localStorageData) {
      delete localStorageData[key]
    }
  })
}

global.localStorage = localStorageMock
