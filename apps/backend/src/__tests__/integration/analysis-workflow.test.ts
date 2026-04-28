/**
 * Integration tests for the end-to-end analysis workflow.
 * Tests processAnalyzeGame() with mocked Prisma, Stockfish, and PGN parser.
 */
import { describe, it, expect, beforeEach, vi } from 'vitest'

// ---------------------------------------------------------------------------
// Mocks — must be declared before any imports
// ---------------------------------------------------------------------------

vi.mock('ioredis', () => {
  const Redis = vi.fn(() => ({
    on: vi.fn(),
    get: vi.fn(),
    set: vi.fn(),
    del: vi.fn(),
    keys: vi.fn().mockResolvedValue([]),
    connect: vi.fn(),
    disconnect: vi.fn(),
  }))
  return { default: Redis }
})

vi.mock('@prisma/client', () => {
  const AnalysisStatus = {
    PENDING: 'PENDING',
    IN_PROGRESS: 'IN_PROGRESS',
    COMPLETED: 'COMPLETED',
    FAILED: 'FAILED',
  }
  const PieceColor = { WHITE: 'WHITE', BLACK: 'BLACK' }
  const MoveClassification = {
    EXCELLENT: 'EXCELLENT',
    GOOD: 'GOOD',
    INACCURACY: 'INACCURACY',
    MISTAKE: 'MISTAKE',
    BLUNDER: 'BLUNDER',
  }
  const mockPrisma = {
    game: {
      update: vi.fn(),
      findMany: vi.fn(),
    },
    moveAnalysis: {
      createMany: vi.fn(),
    },
    user: {
      findUnique: vi.fn(),
    },
    playerStatistics: {
      upsert: vi.fn(),
    },
  }
  return {
    PrismaClient: vi.fn(() => mockPrisma),
    AnalysisStatus,
    PieceColor,
    MoveClassification,
    Prisma: {},
  }
})

vi.mock('@/services/queue.js', () => ({
  analysisQueue: { add: vi.fn(), process: vi.fn() },
  JOB_TYPES: { ANALYZE_GAME: 'ANALYZE_GAME' },
}))

vi.mock('@/services/pgn-parser.js', () => ({
  pgnParser: {
    instance: {
      parsePgn: vi.fn(),
    },
  },
}))

vi.mock('@/services/stockfish-engine.js', () => ({
  stockfishEngine: {
    isEngineReady: vi.fn(),
    initialize: vi.fn(),
    evaluatePosition: vi.fn(),
    getHealthStatus: vi.fn().mockReturnValue({
      isReady: true,
      circuitOpen: false,
      restartAttempts: 0,
      lastError: null,
      isRestarting: false,
      consecutiveFailures: 0,
    }),
  },
}))

vi.mock('@/services/stats-aggregator.js', () => ({
  updatePlayerStatistics: vi.fn(),
  invalidateUserStatsCache: vi.fn(),
}))

// ---------------------------------------------------------------------------
// Imports after mocks
// ---------------------------------------------------------------------------
import { PrismaClient, AnalysisStatus } from '@prisma/client'
import { pgnParser } from '@/services/pgn-parser.js'
import { stockfishEngine } from '@/services/stockfish-engine.js'
import {
  updatePlayerStatistics,
  invalidateUserStatsCache,
} from '@/services/stats-aggregator.js'
import { processAnalyzeGame } from '@/services/analysis-worker.js'

const prisma = new PrismaClient() as any

// ---------------------------------------------------------------------------
// Test data
// ---------------------------------------------------------------------------

const SAMPLE_PGN = `[Event "Test"]\n[White "Alice"]\n[Black "Bob"]\n[Result "1-0"]\n\n1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 1-0`

const SAMPLE_JOB_DATA = {
  gameId: 'game-123',
  pgn: SAMPLE_PGN,
  userId: 'user-456',
}

const MOCK_PARSED_PGN = {
  isValid: true,
  moves: [
    { san: 'e4' },
    { san: 'e5' },
    { san: 'Nf3' },
    { san: 'Nc6' },
    { san: 'Bb5' },
    { san: 'a6' },
  ],
  errors: [],
  warnings: [],
  headers: { White: 'Alice', Black: 'Bob', Result: '1-0' },
  result: '1-0',
  moveText: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6'],
}

const MOCK_EVAL = {
  evaluation: { score: 20, depth: 15 },
  analysisTime: 50,
  fen: '',
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('processAnalyzeGame — end-to-end workflow', () => {
  beforeEach(() => {
    vi.clearAllMocks()

    // Default happy-path setup
    prisma.game.update.mockResolvedValue({})
    prisma.moveAnalysis.createMany.mockResolvedValue({ count: 6 })
    prisma.user.findUnique.mockResolvedValue({
      id: 'user-456',
      username: 'Alice',
    })
    prisma.game.findMany.mockResolvedValue([])
    prisma.playerStatistics.upsert.mockResolvedValue({})

    vi.mocked(stockfishEngine.isEngineReady).mockReturnValue(true)
    vi.mocked(stockfishEngine.evaluatePosition).mockResolvedValue(MOCK_EVAL)
    vi.mocked(pgnParser.instance.parsePgn).mockResolvedValue(
      MOCK_PARSED_PGN as any
    )
    vi.mocked(updatePlayerStatistics).mockResolvedValue()
    vi.mocked(invalidateUserStatsCache).mockResolvedValue()
  })

  it('marks game IN_PROGRESS before processing', async () => {
    await processAnalyzeGame(SAMPLE_JOB_DATA)

    // First update call should set IN_PROGRESS
    expect(prisma.game.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 'game-123' },
        data: { status: AnalysisStatus.IN_PROGRESS },
      })
    )
  })

  it('successfully processes a game: parses PGN → evaluates positions → saves MoveAnalysis → marks COMPLETED', async () => {
    await processAnalyzeGame(SAMPLE_JOB_DATA)

    // PGN was parsed
    expect(pgnParser.instance.parsePgn).toHaveBeenCalledWith(SAMPLE_PGN)

    // Stockfish was called for each move (before + after = 2 per move, 6 moves)
    expect(stockfishEngine.evaluatePosition).toHaveBeenCalled()

    // MoveAnalysis records were persisted
    expect(prisma.moveAnalysis.createMany).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.any(Array),
      })
    )

    // Game marked COMPLETED
    const updateCalls = prisma.game.update.mock.calls
    const completedCall = updateCalls.find(
      (call: any[]) => call[0]?.data?.status === AnalysisStatus.COMPLETED
    )
    expect(completedCall).toBeDefined()
  })

  it('updates game status from PENDING → IN_PROGRESS → COMPLETED', async () => {
    await processAnalyzeGame(SAMPLE_JOB_DATA)

    const statuses = prisma.game.update.mock.calls.map(
      (call: any[]) => call[0]?.data?.status
    )
    expect(statuses).toContain(AnalysisStatus.IN_PROGRESS)
    expect(statuses).toContain(AnalysisStatus.COMPLETED)
  })

  it('marks game as FAILED when PGN is invalid', async () => {
    vi.mocked(pgnParser.instance.parsePgn).mockResolvedValue({
      isValid: false,
      moves: [],
      errors: ['Unexpected token'],
      warnings: [],
      headers: {},
      result: '*',
      moveText: [],
    } as any)

    await expect(processAnalyzeGame(SAMPLE_JOB_DATA)).rejects.toThrow()

    const updateCalls = prisma.game.update.mock.calls
    const failedCall = updateCalls.find(
      (call: any[]) => call[0]?.data?.status === AnalysisStatus.FAILED
    )
    expect(failedCall).toBeDefined()
  })

  it('marks game as FAILED when PGN has zero moves', async () => {
    vi.mocked(pgnParser.instance.parsePgn).mockResolvedValue({
      isValid: true,
      moves: [],
      errors: [],
      warnings: [],
      headers: {},
      result: '*',
      moveText: [],
    } as any)

    await expect(processAnalyzeGame(SAMPLE_JOB_DATA)).rejects.toThrow()

    const updateCalls = prisma.game.update.mock.calls
    const failedCall = updateCalls.find(
      (call: any[]) => call[0]?.data?.status === AnalysisStatus.FAILED
    )
    expect(failedCall).toBeDefined()
  })

  it('handles engine evaluation errors gracefully — skips bad moves and continues', async () => {
    // First evaluation fails, rest succeed
    vi.mocked(stockfishEngine.evaluatePosition)
      .mockRejectedValueOnce(new Error('Engine timeout'))
      .mockResolvedValue(MOCK_EVAL)

    // Should not throw — bad move is skipped
    await expect(processAnalyzeGame(SAMPLE_JOB_DATA)).resolves.toBeUndefined()

    // Game should still be marked COMPLETED
    const updateCalls = prisma.game.update.mock.calls
    const completedCall = updateCalls.find(
      (call: any[]) => call[0]?.data?.status === AnalysisStatus.COMPLETED
    )
    expect(completedCall).toBeDefined()
  })

  it('initializes engine if not ready', async () => {
    vi.mocked(stockfishEngine.isEngineReady).mockReturnValue(false)
    vi.mocked(stockfishEngine.initialize).mockResolvedValue()

    await processAnalyzeGame(SAMPLE_JOB_DATA)

    expect(stockfishEngine.initialize).toHaveBeenCalled()
  })

  it('calls updatePlayerStatistics and invalidateUserStatsCache after completion', async () => {
    await processAnalyzeGame(SAMPLE_JOB_DATA)

    expect(updatePlayerStatistics).toHaveBeenCalledWith(
      'user-456',
      expect.anything(),
      true
    )
    expect(invalidateUserStatsCache).toHaveBeenCalledWith(
      'user-456',
      expect.anything()
    )
  })

  it('does not call updatePlayerStatistics when analysis fails', async () => {
    vi.mocked(pgnParser.instance.parsePgn).mockRejectedValue(
      new Error('Parse error')
    )

    await expect(processAnalyzeGame(SAMPLE_JOB_DATA)).rejects.toThrow()

    expect(updatePlayerStatistics).not.toHaveBeenCalled()
  })
})
