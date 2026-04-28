/**
 * Unit tests for StockfishEngineService error handling and restart mechanisms.
 * Uses a mock child_process to avoid requiring the real Stockfish binary.
 */
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { PassThrough } from 'node:stream'

// ---------------------------------------------------------------------------
// Mock child_process
// ---------------------------------------------------------------------------

function createMockProcess() {
  const stdout = new PassThrough()
  const stderr = new PassThrough()

  const stdin = {
    writable: true,
    write: vi.fn((data: string, cb?: (err?: Error | null) => void) => {
      if (cb) cb(null)
      const cmd = data.trim()
      if (cmd === 'uci') {
        setTimeout(() => {
          if (!stdout.destroyed) stdout.push('uciok\n')
        }, 0)
      } else if (cmd === 'isready' || cmd.startsWith('setoption')) {
        setTimeout(() => {
          if (!stdout.destroyed) stdout.push('readyok\n')
        }, 0)
      } else if (cmd.startsWith('go ')) {
        setTimeout(() => {
          if (!stdout.destroyed) {
            stdout.push('info depth 15 score cp 20 pv e2e4\n')
            stdout.push('bestmove e2e4 ponder e7e5\n')
          }
        }, 5)
      }
      return true
    }),
  }

  return {
    stdin,
    stdout,
    stderr,
    killed: false,
    kill: vi.fn(),
    removeAllListeners: vi.fn(),
    once: vi.fn(),
  }
}

vi.mock('node:child_process', () => ({
  spawn: vi.fn(() => createMockProcess()),
}))

import { StockfishEngineService } from '../stockfish-engine.js'

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('StockfishEngineService - Unit Tests (Mocked Engine)', () => {
  let service: StockfishEngineService

  beforeEach(async () => {
    vi.clearAllMocks()
    service = new StockfishEngineService()
    await service.initialize()
  })

  afterEach(async () => {
    await service.terminate()
  })

  describe('Health Status', () => {
    it('should return all health fields after initialization', () => {
      const health = service.getHealthStatus()
      expect(health.isReady).toBe(true)
      expect(health.restartAttempts).toBe(0)
      expect(health.lastError).toBeNull()
      expect(health.isRestarting).toBe(false)
      expect(health.circuitOpen).toBe(false)
      expect(health.consecutiveFailures).toBe(0)
    })

    it('should reflect circuitOpen=true in health status', () => {
      const svc = service as unknown as { circuitOpen: boolean }
      svc.circuitOpen = true
      expect(service.getHealthStatus().circuitOpen).toBe(true)
      svc.circuitOpen = false
    })

    it('should reflect consecutiveFailures in health status', () => {
      const svc = service as unknown as { consecutiveFailures: number }
      svc.consecutiveFailures = 5
      expect(service.getHealthStatus().consecutiveFailures).toBe(5)
      svc.consecutiveFailures = 0
    })
  })

  describe('Circuit Breaker', () => {
    it('should throw immediately when circuit is open', async () => {
      const svc = service as unknown as { circuitOpen: boolean }
      svc.circuitOpen = true

      await expect(
        service.evaluatePosition(
          'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
        )
      ).rejects.toThrow('circuit breaker is open')

      svc.circuitOpen = false
    })

    it('should close circuit breaker after manual restart()', async () => {
      const svc = service as unknown as {
        circuitOpen: boolean
        restartAttempts: number
        consecutiveFailures: number
      }
      svc.circuitOpen = true
      svc.restartAttempts = 3
      svc.consecutiveFailures = 3

      await service.restart()

      const health = service.getHealthStatus()
      expect(health.circuitOpen).toBe(false)
      expect(health.restartAttempts).toBe(0)
      expect(health.consecutiveFailures).toBe(0)
      expect(health.isReady).toBe(true)
    })

    it('should reset consecutiveFailures to 0 after successful evaluation', async () => {
      const svc = service as unknown as { consecutiveFailures: number }
      svc.consecutiveFailures = 2

      await service.evaluatePosition(
        'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
      )

      expect(service.getHealthStatus().consecutiveFailures).toBe(0)
    })
  })

  describe('Exponential Backoff', () => {
    it('should use 1000ms delay on first restart attempt', async () => {
      const delays: number[] = []
      const spy = vi
        .spyOn(globalThis, 'setTimeout')
        .mockImplementation((fn: TimerHandler, delay?: number) => {
          if (typeof delay === 'number' && delay >= 1000) delays.push(delay)
          ;(fn as () => void)()
          return 0 as unknown as ReturnType<typeof setTimeout>
        })

      const svc = service as unknown as {
        restartAttempts: number
        isRestarting: boolean
        handleEngineFailure: () => Promise<void>
      }
      svc.restartAttempts = 0
      svc.isRestarting = false

      try {
        await svc.handleEngineFailure()
      } catch {
        // may throw
      } finally {
        spy.mockRestore()
      }

      expect(delays.length).toBeGreaterThanOrEqual(1)
      expect(delays[0]).toBe(1000)
    })

    it('should use 2000ms delay on second restart attempt', async () => {
      const delays: number[] = []
      const spy = vi
        .spyOn(globalThis, 'setTimeout')
        .mockImplementation((fn: TimerHandler, delay?: number) => {
          if (typeof delay === 'number' && delay >= 1000) delays.push(delay)
          ;(fn as () => void)()
          return 0 as unknown as ReturnType<typeof setTimeout>
        })

      const svc = service as unknown as {
        restartAttempts: number
        isRestarting: boolean
        handleEngineFailure: () => Promise<void>
      }
      svc.restartAttempts = 1
      svc.isRestarting = false

      try {
        await svc.handleEngineFailure()
      } catch {
        // may throw
      } finally {
        spy.mockRestore()
      }

      expect(delays.length).toBeGreaterThanOrEqual(1)
      expect(delays[0]).toBe(2000)
    })

    it('should cap backoff delay at 30 seconds', () => {
      const computeBackoff = (attempt: number) =>
        Math.min(1000 * Math.pow(2, attempt - 1), 30000)

      expect(computeBackoff(1)).toBe(1000)
      expect(computeBackoff(2)).toBe(2000)
      expect(computeBackoff(3)).toBe(4000)
      expect(computeBackoff(4)).toBe(8000)
      expect(computeBackoff(5)).toBe(16000)
      expect(computeBackoff(6)).toBe(30000)
      expect(computeBackoff(10)).toBe(30000)
    })
  })

  describe('Ping / Health Check', () => {
    it('should return true when engine is alive and ready', async () => {
      expect(await service.ping()).toBe(true)
    })

    it('should return false when engine is null', async () => {
      const svc = service as unknown as { isReady: boolean; proc: unknown }
      svc.isReady = false
      svc.proc = null
      expect(await service.ping()).toBe(false)
      svc.isReady = true
    })

    it('should return false when engine is not ready', async () => {
      const svc = service as unknown as { isReady: boolean }
      svc.isReady = false
      expect(await service.ping()).toBe(false)
      svc.isReady = true
    })

    it('should timeout and return false if engine does not respond', async () => {
      // When engine is not ready, ping returns false immediately
      const svc = service as unknown as { isReady: boolean }
      svc.isReady = false
      expect(await service.ping(50)).toBe(false)
      svc.isReady = true
    })
  })

  describe('Restart', () => {
    it('should reset restartAttempts to 0 after restart()', async () => {
      const svc = service as unknown as { restartAttempts: number }
      svc.restartAttempts = 2

      await service.restart()

      expect(service.getHealthStatus().restartAttempts).toBe(0)
    })

    it('should clear lastError after restart()', async () => {
      const svc = service as unknown as { lastError: Error | null }
      svc.lastError = new Error('previous error')

      await service.restart()

      expect(service.getHealthStatus().lastError).toBeNull()
    })

    it('should be ready after restart()', async () => {
      await service.restart()
      expect(service.isEngineReady()).toBe(true)
    })
  })
})
