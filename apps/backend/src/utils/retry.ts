import { logger } from './logger.js'

export interface RetryOptions {
  maxRetries?: number
  baseDelay?: number
  maxDelay?: number
  /** Jitter factor 0-1 (default 0.2) */
  jitter?: number
  /** Return true to abort retrying early (e.g. 404 is not retryable) */
  shouldRetry?: (error: unknown, attempt: number) => boolean
}

/**
 * Retry an async operation with exponential backoff + jitter.
 *
 * Validates: Requirement 6.1 – exponential backoff retry logic
 */
export async function retryWithBackoff<T>(
  operation: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const {
    maxRetries = 3,
    baseDelay = 1000,
    maxDelay = 30000,
    jitter = 0.2,
    shouldRetry = () => true,
  } = options

  let lastError: unknown

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await operation()
    } catch (error) {
      lastError = error

      if (attempt >= maxRetries || !shouldRetry(error, attempt)) {
        break
      }

      const exponential = baseDelay * Math.pow(2, attempt)
      const jitterAmount = exponential * jitter * Math.random()
      const delay = Math.min(exponential + jitterAmount, maxDelay)

      logger.warn('Operation failed, retrying with backoff', {
        attempt: attempt + 1,
        maxRetries,
        delayMs: Math.round(delay),
        error: error instanceof Error ? error.message : String(error),
      })

      await new Promise(resolve => setTimeout(resolve, delay))
    }
  }

  throw lastError
}
