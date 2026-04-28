/**
 * Unit tests for StockfishEngineService — position evaluation with mock responses.
 * Injects a mock child process to bypass the real Stockfish binary.
 * Covers: evaluatePosition, parseEvaluation, batch evaluation, and response parsing.
 */
import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { PassThrough } from 'node:stream'

// ---------------------------------------------------------------------------
// Mock child_process
// ---------------------------------------------------------------------------

function createMockProcess(
  goResponse: string[] = [
    'info depth 1 score cp 30 nodes 100 pv e2e4',
    'info depth 10 score cp 25 nodes 5000 pv e2e4 e7e5',
    'info depth 15 score cp 20 nodes 50000 pv e2e4 e7e5 g1f3',
    'bestmove e2e4 ponder e7e5',
  ]
) {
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
        goResponse.forEach((line, i) => sendLine(line, i * 2))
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

// ---------------------------------------------------------------------------
// Import service AFTER mock
// ---------------------------------------------------------------------------
import { StockfishEngineService } from '../stockfish-engine.js'

// ---------------------------------------------------------------------------
// Helper to inject custom go responses
// ---------------------------------------------------------------------------

async function createServiceWithResponses(
  goResponse: string[]
): Promise<StockfishEngineService> {
  const { spawn } = await import('node:child_process')
  vi.mocked(spawn).mockImplementationOnce(
    () => createMockProcess(goResponse) as any
  )

  const svc = new StockfishEngineService()
  await svc.initialize()
  return svc
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const STARTING_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
const AFTER_E4_FEN =
  'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1'

// ---------------------------------------------------------------------------
// evaluatePosition
// ---------------------------------------------------------------------------

describe('StockfishEngineService — evaluatePosition (mocked)', () => {
  let service: StockfishEngineService

  beforeEach(async () => {
    vi.clearAllMocks()
    service = new StockfishEngineService()
    await service.initialize()
  })

  afterEach(async () => {
    await service.terminate()
  })

  it('returns a PositionEvaluation with correct shape', async () => {
    const result = await service.evaluatePosition(STARTING_FEN)

    expect(result).toHaveProperty('fen', STARTING_FEN)
    expect(result).toHaveProperty('evaluation')
    expect(result).toHaveProperty('analysisTime')
    expect(typeof result.analysisTime).toBe('number')
    expect(result.analysisTime).toBeGreaterThanOrEqual(0)
  })

  it('returns the deepest depth score from multi-depth info lines', async () => {
    const result = await service.evaluatePosition(STARTING_FEN)
    // Mock sends depth 1 (cp 30), depth 10 (cp 25), depth 15 (cp 20)
    expect(result.evaluation.score).toBe(20)
    expect(result.evaluation.depth).toBe(15)
  })

  it('returns the best move from the bestmove line', async () => {
    const result = await service.evaluatePosition(STARTING_FEN)
    expect(result.evaluation.bestMove).toBe('e2e4')
  })

  it('records analysisTime as a non-negative number', async () => {
    const result = await service.evaluatePosition(STARTING_FEN)
    expect(result.analysisTime).toBeGreaterThanOrEqual(0)
  })

  it('resets consecutiveFailures to 0 after a successful evaluation', async () => {
    const svc = service as unknown as { consecutiveFailures: number }
    svc.consecutiveFailures = 3

    await service.evaluatePosition(STARTING_FEN)

    expect(service.getHealthStatus().consecutiveFailures).toBe(0)
  })

  it('evaluates a different position (after 1.e4)', async () => {
    const result = await service.evaluatePosition(AFTER_E4_FEN)
    expect(result.fen).toBe(AFTER_E4_FEN)
    expect(result.evaluation).toBeDefined()
  })
})

// ---------------------------------------------------------------------------
// Mate score handling
// ---------------------------------------------------------------------------

describe('StockfishEngineService — mate score handling (mocked)', () => {
  let service: StockfishEngineService

  beforeEach(async () => {
    vi.clearAllMocks()
    service = await createServiceWithResponses([
      'info depth 5 score mate 3 pv d1h5 e8d8 h5f7',
      'bestmove d1h5 ponder e8d8',
    ])
  })

  afterEach(async () => {
    await service.terminate()
  })

  it('converts positive mate score to +30000 centipawns', async () => {
    const result = await service.evaluatePosition(STARTING_FEN)
    expect(result.evaluation.score).toBe(30000)
    expect(result.evaluation.mate).toBe(3)
  })
})

describe('StockfishEngineService — negative mate score (mocked)', () => {
  let service: StockfishEngineService

  beforeEach(async () => {
    vi.clearAllMocks()
    service = await createServiceWithResponses([
      'info depth 5 score mate -2 pv e8d8',
      'bestmove e8d8',
    ])
  })

  afterEach(async () => {
    await service.terminate()
  })

  it('converts negative mate score to -30000 centipawns', async () => {
    const result = await service.evaluatePosition(STARTING_FEN)
    expect(result.evaluation.score).toBe(-30000)
    expect(result.evaluation.mate).toBe(-2)
  })
})

// ---------------------------------------------------------------------------
// evaluatePositionsBatch
// ---------------------------------------------------------------------------

describe('StockfishEngineService — evaluatePositionsBatch (mocked)', () => {
  let service: StockfishEngineService

  beforeEach(async () => {
    vi.clearAllMocks()
    service = new StockfishEngineService()
    await service.initialize()
  })

  afterEach(async () => {
    await service.terminate()
  })

  it('returns empty array for empty input', async () => {
    expect(await service.evaluatePositionsBatch([])).toEqual([])
  })

  it('returns one result per FEN', async () => {
    const results = await service.evaluatePositionsBatch(
      [STARTING_FEN, AFTER_E4_FEN],
      2
    )
    expect(results).toHaveLength(2)
  })

  it('each result has the correct fen field', async () => {
    const results = await service.evaluatePositionsBatch(
      [STARTING_FEN, AFTER_E4_FEN],
      2
    )
    expect(results[0].fen).toBe(STARTING_FEN)
    expect(results[1].fen).toBe(AFTER_E4_FEN)
  })

  it('handles single FEN in batch', async () => {
    const results = await service.evaluatePositionsBatch([STARTING_FEN], 1)
    expect(results).toHaveLength(1)
    expect(results[0].fen).toBe(STARTING_FEN)
  })
})

// ---------------------------------------------------------------------------
// evaluatePositionsParallel
// ---------------------------------------------------------------------------

describe('StockfishEngineService — evaluatePositionsParallel (mocked)', () => {
  let service: StockfishEngineService

  beforeEach(async () => {
    vi.clearAllMocks()
    service = new StockfishEngineService()
    await service.initialize()
  })

  afterEach(async () => {
    await service.terminate()
  })

  it('returns empty array for empty input', async () => {
    expect(await service.evaluatePositionsParallel([])).toEqual([])
  })

  it('returns one result per FEN', async () => {
    const results = await service.evaluatePositionsParallel([
      STARTING_FEN,
      AFTER_E4_FEN,
    ])
    expect(results).toHaveLength(2)
  })

  it('each result has fen, evaluation, and analysisTime', async () => {
    const results = await service.evaluatePositionsParallel([STARTING_FEN])
    expect(results[0]).toHaveProperty('fen')
    expect(results[0]).toHaveProperty('evaluation')
    expect(results[0]).toHaveProperty('analysisTime')
  })
})

// ---------------------------------------------------------------------------
// Circuit breaker
// ---------------------------------------------------------------------------

describe('StockfishEngineService — circuit breaker with evaluation (mocked)', () => {
  let service: StockfishEngineService

  beforeEach(async () => {
    vi.clearAllMocks()
    service = new StockfishEngineService()
    await service.initialize()
  })

  afterEach(async () => {
    await service.terminate()
  })

  it('throws when circuit is open before evaluation', async () => {
    const svc = service as unknown as { circuitOpen: boolean }
    svc.circuitOpen = true

    await expect(service.evaluatePosition(STARTING_FEN)).rejects.toThrow(
      'circuit breaker is open'
    )
    svc.circuitOpen = false
  })
})

// ---------------------------------------------------------------------------
// Health status
// ---------------------------------------------------------------------------

describe('StockfishEngineService — health status (mocked)', () => {
  let service: StockfishEngineService

  beforeEach(async () => {
    vi.clearAllMocks()
    service = new StockfishEngineService()
    await service.initialize()
  })

  afterEach(async () => {
    await service.terminate()
  })

  it('returns all health fields after initialization', () => {
    const health = service.getHealthStatus()
    expect(health.isReady).toBe(true)
    expect(health.restartAttempts).toBe(0)
    expect(health.lastError).toBeNull()
    expect(health.isRestarting).toBe(false)
    expect(health.circuitOpen).toBe(false)
    expect(health.consecutiveFailures).toBe(0)
  })

  it('isEngineReady() returns true when initialized', () => {
    expect(service.isEngineReady()).toBe(true)
  })

  it('reflects circuitOpen=true in health status', () => {
    const svc = service as unknown as { circuitOpen: boolean }
    svc.circuitOpen = true
    expect(service.getHealthStatus().circuitOpen).toBe(true)
    svc.circuitOpen = false
  })

  it('reflects consecutiveFailures in health status', () => {
    const svc = service as unknown as { consecutiveFailures: number }
    svc.consecutiveFailures = 5
    expect(service.getHealthStatus().consecutiveFailures).toBe(5)
    svc.consecutiveFailures = 0
  })
})

// ---------------------------------------------------------------------------
// Ping
// ---------------------------------------------------------------------------

describe('StockfishEngineService — ping (mocked)', () => {
  let service: StockfishEngineService

  beforeEach(async () => {
    vi.clearAllMocks()
    service = new StockfishEngineService()
    await service.initialize()
  })

  afterEach(async () => {
    await service.terminate()
  })

  it('returns true when engine is alive and ready', async () => {
    expect(await service.ping()).toBe(true)
  })

  it('returns false when engine is null', async () => {
    const svc = service as unknown as { isReady: boolean; proc: unknown }
    svc.isReady = false
    svc.proc = null
    expect(await service.ping()).toBe(false)
    svc.isReady = true
  })

  it('returns false when engine is not ready', async () => {
    const svc = service as unknown as { isReady: boolean }
    svc.isReady = false
    expect(await service.ping()).toBe(false)
    svc.isReady = true
  })
})
