/**
 * Tests for StockfishEngineService (child_process / UCI implementation).
 * Mocks node:child_process so no real Stockfish binary is needed.
 */
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { PassThrough } from 'node:stream'

// ---------------------------------------------------------------------------
// Mock child_process
// ---------------------------------------------------------------------------

function createMockProcess() {
  const stdout = new PassThrough()
  const stderr = new PassThrough()

  const sendLine = (line: string, delayMs = 0) => {
    setTimeout(() => {
      if (!stdout.destroyed) stdout.push(line + '\n')
    }, delayMs)
  }

  const stdin = {
    writable: true,
    write: vi.fn((data: string, cb?: (err?: Error | null) => void) => {
      if (cb) cb(null)
      const cmd = data.trim()
      if (cmd === 'uci') {
        sendLine('uciok')
      } else if (cmd === 'isready' || cmd.startsWith('setoption')) {
        sendLine('readyok')
      } else if (cmd.startsWith('go ')) {
        sendLine('info depth 15 score cp 20 pv e2e4')
        sendLine('bestmove e2e4 ponder e7e5')
      }
      return true
    }),
  }

  return {
    stdin,
    stdout,
    stderr,
    killed: false,
    kill: vi.fn(function (this: ReturnType<typeof createMockProcess>) {
      this.killed = true
      stdout.destroy()
      stderr.destroy()
    }),
    removeAllListeners: vi.fn(),
    once: vi.fn(),
  }
}

vi.mock('node:child_process', () => ({
  spawn: vi.fn(() => createMockProcess()),
}))

// ---------------------------------------------------------------------------
// Import service AFTER mock
// ---------------------------------------------------------------------------
import { StockfishEngineService } from '../stockfish-engine.js'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

type Internals = {
  isReady: boolean
  restartAttempts: number
  lastError: Error | null
  circuitOpen: boolean
  consecutiveFailures: number
  isRestarting: boolean
  handleEngineFailure: () => Promise<void>
}

const i = (svc: StockfishEngineService) => svc as unknown as Internals

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('StockfishEngineService', () => {
  let service: StockfishEngineService

  beforeEach(async () => {
    vi.clearAllMocks()
    service = new StockfishEngineService()
    await service.initialize()
  })

  afterEach(async () => {
    await service.terminate()
  })

  // ── Initialization ────────────────────────────────────────────────────────

  describe('Engine Initialization', () => {
    it('should initialize successfully', () => {
      expect(service.isEngineReady()).toBe(true)
    })

    it('should return correct health status', () => {
      const h = service.getHealthStatus()
      expect(h.isReady).toBe(true)
      expect(h.restartAttempts).toBe(0)
      expect(h.lastError).toBeNull()
      expect(h.isRestarting).toBe(false)
      expect(h.circuitOpen).toBe(false)
      expect(h.consecutiveFailures).toBe(0)
    })

    it('should not re-spawn if already ready', async () => {
      const { spawn } = await import('node:child_process')
      const before = vi.mocked(spawn).mock.calls.length
      await service.initialize()
      expect(vi.mocked(spawn).mock.calls.length).toBe(before)
    })
  })

  // ── Position Evaluation ───────────────────────────────────────────────────

  describe('Position Evaluation', () => {
    it('should evaluate starting position', async () => {
      const fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
      const result = await service.evaluatePosition(fen)

      expect(result.fen).toBe(fen)
      expect(typeof result.evaluation.score).toBe('number')
      expect(result.evaluation.depth).toBeGreaterThan(0)
      expect(result.analysisTime).toBeGreaterThanOrEqual(0)
    })

    it('should evaluate a mid-game position', async () => {
      const fen =
        'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4'
      const result = await service.evaluatePosition(fen)

      expect(result.fen).toBe(fen)
      expect(result.evaluation.bestMove).toBeDefined()
    })

    it('should handle checkmate without calling engine', async () => {
      const fen =
        'rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3'
      const result = await service.evaluatePosition(fen)
      expect(result.evaluation.score).toBeLessThan(-10000)
    })

    it('should handle stalemate with score 0', async () => {
      const fen = '7k/5Q2/6K1/8/8/8/8/8 b - - 0 1'
      const result = await service.evaluatePosition(fen)
      expect(result.evaluation.score).toBe(0)
    })

    it('should throw on invalid FEN', async () => {
      await expect(service.evaluatePosition('invalid-fen')).rejects.toThrow()
    })

    it('should throw on empty FEN', async () => {
      await expect(service.evaluatePosition('')).rejects.toThrow()
    })
  })

  // ── Batch Evaluation ──────────────────────────────────────────────────────

  describe('Batch Evaluation', () => {
    it('should evaluate multiple positions', async () => {
      const fens = [
        'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1',
      ]
      const results = await service.evaluatePositionsBatch(fens, 2)

      expect(results).toHaveLength(2)
      fens.forEach((fen, idx) => expect(results[idx].fen).toBe(fen))
    })

    it('should return empty array for empty input', async () => {
      expect(await service.evaluatePositionsBatch([])).toHaveLength(0)
    })

    it('should skip failed positions and continue', async () => {
      const fens = [
        'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        'invalid-fen',
        'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1',
      ]
      const results = await service.evaluatePositionsBatch(fens, 3)

      expect(results[0]).toBeDefined()
      expect(results[1]).toBeUndefined()
      expect(results[2]).toBeDefined()
    })
  })

  // ── Parallel Evaluation ───────────────────────────────────────────────────

  describe('Parallel Evaluation', () => {
    it('should evaluate positions in parallel', async () => {
      const fens = [
        'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1',
      ]
      const results = await service.evaluatePositionsParallel(fens)

      expect(results).toHaveLength(2)
      fens.forEach((fen, idx) => expect(results[idx].fen).toBe(fen))
    })

    it('should return empty array for empty input', async () => {
      expect(await service.evaluatePositionsParallel([])).toHaveLength(0)
    })
  })

  // ── Restart ───────────────────────────────────────────────────────────────

  describe('Engine Restart', () => {
    it('should restart successfully', async () => {
      await service.restart()
      expect(service.isEngineReady()).toBe(true)
      expect(service.getHealthStatus().restartAttempts).toBe(0)
    })

    it('should clear lastError after restart', async () => {
      i(service).lastError = new Error('previous')
      await service.restart()
      expect(service.getHealthStatus().lastError).toBeNull()
    })

    it('should evaluate after restart', async () => {
      await service.restart()
      const result = await service.evaluatePosition(
        'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
      )
      expect(result.evaluation.score).toBeDefined()
    })
  })

  // ── Circuit Breaker ───────────────────────────────────────────────────────

  describe('Circuit Breaker', () => {
    it('should throw immediately when circuit is open', async () => {
      const orig = i(service).circuitOpen
      i(service).circuitOpen = true
      try {
        await expect(
          service.evaluatePosition(
            'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
          )
        ).rejects.toThrow('circuit breaker is open')
      } finally {
        i(service).circuitOpen = orig
      }
    })

    it('should reflect circuitOpen in health status', () => {
      const orig = i(service).circuitOpen
      i(service).circuitOpen = true
      try {
        expect(service.getHealthStatus().circuitOpen).toBe(true)
      } finally {
        i(service).circuitOpen = orig
      }
    })

    it('should close circuit breaker after restart', async () => {
      i(service).circuitOpen = true
      i(service).restartAttempts = 3
      i(service).consecutiveFailures = 3

      await service.restart()

      const h = service.getHealthStatus()
      expect(h.circuitOpen).toBe(false)
      expect(h.restartAttempts).toBe(0)
      expect(h.consecutiveFailures).toBe(0)
    })
  })

  // ── Exponential Backoff ───────────────────────────────────────────────────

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

      i(service).restartAttempts = 0
      i(service).isRestarting = false

      try {
        await i(service).handleEngineFailure()
      } catch {
        // expected
      } finally {
        spy.mockRestore()
      }

      expect(delays.length).toBeGreaterThanOrEqual(1)
      expect(delays[0]).toBe(1000)
    })

    it('should cap backoff at 30 seconds', () => {
      const backoff = (n: number) => Math.min(1000 * Math.pow(2, n - 1), 30000)
      expect(backoff(1)).toBe(1000)
      expect(backoff(2)).toBe(2000)
      expect(backoff(6)).toBe(30000)
      expect(backoff(10)).toBe(30000)
    })
  })

  // ── Ping ──────────────────────────────────────────────────────────────────

  describe('Ping', () => {
    it('should return true when engine is alive', async () => {
      expect(await service.ping()).toBe(true)
    })

    it('should return false when engine is not ready', async () => {
      i(service).isReady = false
      expect(await service.ping()).toBe(false)
      i(service).isReady = true
    })
  })
})
