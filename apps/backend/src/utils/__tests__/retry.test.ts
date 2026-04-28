import { describe, it, expect, vi } from 'vitest'
import { retryWithBackoff } from '../retry.js'

describe('retryWithBackoff', () => {
  it('returns result on first success', async () => {
    const op = vi.fn().mockResolvedValue('ok')
    const result = await retryWithBackoff(op, { maxRetries: 3, baseDelay: 1 })
    expect(result).toBe('ok')
    expect(op).toHaveBeenCalledTimes(1)
  })

  it('retries on failure and succeeds eventually', async () => {
    let calls = 0
    const op = vi.fn().mockImplementation(() => {
      calls++
      if (calls < 3) return Promise.reject(new Error('transient'))
      return Promise.resolve('recovered')
    })
    const result = await retryWithBackoff(op, {
      maxRetries: 3,
      baseDelay: 1,
      maxDelay: 5,
    })
    expect(result).toBe('recovered')
    expect(op).toHaveBeenCalledTimes(3)
  })

  it('throws after maxRetries exhausted', async () => {
    const op = vi.fn().mockRejectedValue(new Error('persistent'))
    await expect(
      retryWithBackoff(op, { maxRetries: 2, baseDelay: 1, maxDelay: 5 })
    ).rejects.toThrow('persistent')
    expect(op).toHaveBeenCalledTimes(3)
  })

  it('stops retrying when shouldRetry returns false', async () => {
    const op = vi.fn().mockRejectedValue(new Error('fatal'))
    await expect(
      retryWithBackoff(op, {
        maxRetries: 5,
        baseDelay: 1,
        shouldRetry: () => false,
      })
    ).rejects.toThrow('fatal')
    expect(op).toHaveBeenCalledTimes(1)
  })
})
