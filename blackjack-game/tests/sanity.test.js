import { describe, it, expect } from 'vitest'

/**
 * Sanity test to verify Vitest setup works
 * This test should pass immediately - it's just verifying the test infrastructure
 */
describe('Vitest Setup Sanity Check', () => {
  it('basic arithmetic works', () => {
    expect(2 + 2).toBe(4)
  })

  it('string operations work', () => {
    expect('hello'.toUpperCase()).toBe('HELLO')
  })

  it('array operations work', () => {
    const arr = [1, 2, 3]
    expect(arr.length).toBe(3)
    expect(arr.includes(2)).toBe(true)
  })
})
