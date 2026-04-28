/**
 * Unit tests for /api/games endpoints.
 * Prisma and queue are mocked so no real DB is needed.
 */
import { describe, it, expect, beforeEach, vi } from 'vitest'
import express from 'express'
import request from 'supertest'
import { errorHandler } from '@/middleware/errorHandler.js'

// ---------------------------------------------------------------------------
// Mocks
// ---------------------------------------------------------------------------

vi.mock('@prisma/client', () => {
  const AnalysisStatus = {
    PENDING: 'PENDING',
    IN_PROGRESS: 'IN_PROGRESS',
    COMPLETED: 'COMPLETED',
    FAILED: 'FAILED',
  }
  const MoveClassification = {
    EXCELLENT: 'EXCELLENT',
    GOOD: 'GOOD',
    INACCURACY: 'INACCURACY',
    MISTAKE: 'MISTAKE',
    BLUNDER: 'BLUNDER',
  }
  const PieceColor = { WHITE: 'WHITE', BLACK: 'BLACK' }
  const mockPrisma = {
    game: {
      findUnique: vi.fn(),
      findMany: vi.fn(),
    },
    moveAnalysis: {
      findMany: vi.fn(),
      count: vi.fn(),
    },
  }
  return {
    PrismaClient: vi.fn(() => mockPrisma),
    AnalysisStatus,
    MoveClassification,
    PieceColor,
    Prisma: {},
  }
})

vi.mock('@/services/queue.js', () => ({
  analysisQueue: { add: vi.fn() },
  JOB_TYPES: { ANALYZE_GAME: 'ANALYZE_GAME' },
}))

// ---------------------------------------------------------------------------
// Imports after mocks
// ---------------------------------------------------------------------------
import { PrismaClient, AnalysisStatus } from '@prisma/client'
import { analysisQueue } from '@/services/queue.js'
import { gamesRouter } from '../games.js'

const prisma = new PrismaClient() as any

function buildApp() {
  const app = express()
  app.use(express.json())
  app.use('/api/games', gamesRouter)
  app.use(errorHandler)
  return app
}

// Valid UUIDs for testing
const GAME_ID_1 = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
const GAME_ID_2 = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'
const GAME_ID_3 = 'cccccccc-cccc-cccc-cccc-cccccccccccc'
const GAME_ID_4 = 'dddddddd-dddd-dddd-dddd-dddddddddddd'
const GAME_ID_5 = 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'
const USER_ID_1 = '11111111-1111-1111-1111-111111111111'

// ---------------------------------------------------------------------------
// GET /api/games/:gameId
// ---------------------------------------------------------------------------

describe('GET /api/games/:gameId', () => {
  beforeEach(() => vi.clearAllMocks())

  it('returns 404 when game does not exist', async () => {
    prisma.game.findUnique.mockResolvedValue(null)
    const app = buildApp()
    const res = await request(app).get(`/api/games/${GAME_ID_1}`)
    expect(res.status).toBe(404)
    expect(res.body.error.message).toMatch(/not found/i)
  })

  it('returns game metadata and analysis summary', async () => {
    prisma.game.findUnique.mockResolvedValue({
      id: GAME_ID_1,
      white: 'alice',
      black: 'bob',
      whiteRating: 1500,
      blackRating: 1480,
      result: 'WHITE_WIN',
      timeControl: '600',
      date: new Date('2024-01-01'),
      status: 'COMPLETED',
      moves: [
        { centipawnLoss: 0, classification: 'EXCELLENT', moveNumber: 1 },
        { centipawnLoss: 15, classification: 'GOOD', moveNumber: 2 },
        { centipawnLoss: 300, classification: 'BLUNDER', moveNumber: 3 },
      ],
    })

    const app = buildApp()
    const res = await request(app).get(`/api/games/${GAME_ID_1}`)

    expect(res.status).toBe(200)
    expect(res.body.gameId).toBe(GAME_ID_1)
    expect(res.body.metadata.white).toBe('alice')
    expect(res.body.metadata.result).toBe('WHITE_WIN')
    expect(res.body.analysis).toBeDefined()
    expect(res.body.analysis.totalMoves).toBe(3)
    expect(res.body.analysis.moveClassification.excellent).toBe(1)
    expect(res.body.analysis.moveClassification.good).toBe(1)
    expect(res.body.analysis.moveClassification.blunder).toBe(1)
  })

  it('computes accuracy score correctly from moves', async () => {
    // 2 moves: loss 0 and 20 → avg = 10 → accuracy = 90
    prisma.game.findUnique.mockResolvedValue({
      id: GAME_ID_2,
      white: 'alice',
      black: 'bob',
      whiteRating: 1500,
      blackRating: 1480,
      result: 'WHITE_WIN',
      timeControl: '600',
      date: new Date('2024-01-01'),
      status: 'COMPLETED',
      moves: [
        { centipawnLoss: 0, classification: 'EXCELLENT', moveNumber: 1 },
        { centipawnLoss: 20, classification: 'GOOD', moveNumber: 2 },
      ],
    })

    const app = buildApp()
    const res = await request(app).get(`/api/games/${GAME_ID_2}`)

    expect(res.status).toBe(200)
    expect(res.body.analysis.accuracyScore).toBeCloseTo(90, 5)
  })

  it('returns null accuracyScore when no moves have centipawn loss', async () => {
    prisma.game.findUnique.mockResolvedValue({
      id: GAME_ID_3,
      white: 'alice',
      black: 'bob',
      whiteRating: 1500,
      blackRating: 1480,
      result: 'WHITE_WIN',
      timeControl: '600',
      date: new Date('2024-01-01'),
      status: 'PENDING',
      moves: [],
    })

    const app = buildApp()
    const res = await request(app).get(`/api/games/${GAME_ID_3}`)

    expect(res.status).toBe(200)
    expect(res.body.analysis.accuracyScore).toBeNull()
  })

  it('excludes analysis when includeMoveSummary=false', async () => {
    prisma.game.findUnique.mockResolvedValue({
      id: GAME_ID_4,
      white: 'alice',
      black: 'bob',
      whiteRating: 1500,
      blackRating: 1480,
      result: 'WHITE_WIN',
      timeControl: '600',
      date: new Date('2024-01-01'),
      status: 'COMPLETED',
    })

    const app = buildApp()
    const res = await request(app).get(
      `/api/games/${GAME_ID_4}?includeMoveSummary=false`
    )

    expect(res.status).toBe(200)
    expect(res.body.analysis).toBeUndefined()
  })
})

// ---------------------------------------------------------------------------
// GET /api/games/:gameId/moves
// ---------------------------------------------------------------------------

describe('GET /api/games/:gameId/moves', () => {
  beforeEach(() => vi.clearAllMocks())

  it('returns 404 when game does not exist', async () => {
    prisma.game.findUnique.mockResolvedValue(null)
    const app = buildApp()
    const res = await request(app).get(`/api/games/${GAME_ID_1}/moves`)
    expect(res.status).toBe(404)
  })

  it('returns paginated moves for a known game', async () => {
    prisma.game.findUnique.mockResolvedValue({ id: GAME_ID_1 })
    prisma.moveAnalysis.findMany.mockResolvedValue([
      {
        id: 'm1',
        gameId: GAME_ID_1,
        moveNumber: 1,
        san: 'e4',
        centipawnLoss: 0,
        classification: 'EXCELLENT',
        color: 'WHITE',
      },
      {
        id: 'm2',
        gameId: GAME_ID_1,
        moveNumber: 2,
        san: 'e5',
        centipawnLoss: 5,
        classification: 'EXCELLENT',
        color: 'BLACK',
      },
    ])
    prisma.moveAnalysis.count.mockResolvedValue(2)

    const app = buildApp()
    const res = await request(app).get(`/api/games/${GAME_ID_1}/moves`)

    expect(res.status).toBe(200)
    expect(res.body.moves).toHaveLength(2)
    expect(res.body.pagination.total).toBe(2)
    expect(res.body.moves[0].san).toBe('e4')
  })

  it('returns 400 for invalid color filter', async () => {
    prisma.game.findUnique.mockResolvedValue({ id: GAME_ID_1 })
    const app = buildApp()
    const res = await request(app).get(
      `/api/games/${GAME_ID_1}/moves?color=INVALID`
    )
    expect(res.status).toBe(400)
    expect(res.body.error.message).toMatch(/color/i)
  })

  it('returns 400 for invalid classification filter', async () => {
    prisma.game.findUnique.mockResolvedValue({ id: GAME_ID_1 })
    const app = buildApp()
    const res = await request(app).get(
      `/api/games/${GAME_ID_1}/moves?classification=INVALID`
    )
    expect(res.status).toBe(400)
    expect(res.body.error.message).toMatch(/classification/i)
  })

  it('filters by color when valid color is provided', async () => {
    prisma.game.findUnique.mockResolvedValue({ id: GAME_ID_1 })
    prisma.moveAnalysis.findMany.mockResolvedValue([])
    prisma.moveAnalysis.count.mockResolvedValue(0)

    const app = buildApp()
    const res = await request(app).get(
      `/api/games/${GAME_ID_1}/moves?color=WHITE`
    )

    expect(res.status).toBe(200)
    expect(prisma.moveAnalysis.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({ color: 'WHITE' }),
      })
    )
  })

  it('filters by classification when valid classification is provided', async () => {
    prisma.game.findUnique.mockResolvedValue({ id: GAME_ID_1 })
    prisma.moveAnalysis.findMany.mockResolvedValue([])
    prisma.moveAnalysis.count.mockResolvedValue(0)

    const app = buildApp()
    const res = await request(app).get(
      `/api/games/${GAME_ID_1}/moves?classification=BLUNDER`
    )

    expect(res.status).toBe(200)
    expect(prisma.moveAnalysis.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({ classification: 'BLUNDER' }),
      })
    )
  })

  it('respects page and limit query params', async () => {
    prisma.game.findUnique.mockResolvedValue({ id: GAME_ID_1 })
    prisma.moveAnalysis.findMany.mockResolvedValue([])
    prisma.moveAnalysis.count.mockResolvedValue(100)

    const app = buildApp()
    const res = await request(app).get(
      `/api/games/${GAME_ID_1}/moves?page=3&limit=20`
    )

    expect(res.status).toBe(200)
    expect(res.body.pagination.page).toBe(3)
    expect(res.body.pagination.limit).toBe(20)
    expect(res.body.pagination.totalPages).toBe(5)
  })
})

// ---------------------------------------------------------------------------
// POST /api/games/batch-analyze
// ---------------------------------------------------------------------------

describe('POST /api/games/batch-analyze', () => {
  beforeEach(() => vi.clearAllMocks())

  it('returns 400 when gameIds is missing', async () => {
    const app = buildApp()
    const res = await request(app).post('/api/games/batch-analyze').send({})
    expect(res.status).toBe(400)
    expect(res.body.error.message).toMatch(/gameIds/i)
  })

  it('returns 400 when gameIds is empty array', async () => {
    const app = buildApp()
    const res = await request(app)
      .post('/api/games/batch-analyze')
      .send({ gameIds: [] })
    expect(res.status).toBe(400)
  })

  it('returns 400 when more than 50 gameIds are provided', async () => {
    const app = buildApp()
    const gameIds = Array.from(
      { length: 51 },
      (_, i) => `${i.toString().padStart(8, '0')}-0000-0000-0000-000000000000`
    )
    const res = await request(app)
      .post('/api/games/batch-analyze')
      .send({ gameIds })
    expect(res.status).toBe(400)
    expect(res.body.error.message).toMatch(/50/i)
  })

  it('returns 400 when gameIds contains non-string values', async () => {
    const app = buildApp()
    const res = await request(app)
      .post('/api/games/batch-analyze')
      .send({ gameIds: [1, 2, 3] })
    expect(res.status).toBe(400)
  })

  it('queues pending games and skips completed/in-progress ones', async () => {
    prisma.game.findMany.mockResolvedValue([
      {
        id: GAME_ID_1,
        pgn: '1. e4 1-0',
        userId: USER_ID_1,
        status: AnalysisStatus.PENDING,
      },
      {
        id: GAME_ID_2,
        pgn: '1. d4 1-0',
        userId: USER_ID_1,
        status: AnalysisStatus.COMPLETED,
      },
    ])
    vi.mocked(analysisQueue.add).mockResolvedValue({} as any)

    const app = buildApp()
    const res = await request(app)
      .post('/api/games/batch-analyze')
      .send({ gameIds: [GAME_ID_1, GAME_ID_2] })

    expect(res.status).toBe(202)
    expect(res.body.queued).toBe(1)
    expect(res.body.skipped).toBe(1)
    expect(res.body.gameIds).toContain(GAME_ID_1)
    expect(res.body.gameIds).not.toContain(GAME_ID_2)
  })

  it('counts not-found gameIds as skipped', async () => {
    prisma.game.findMany.mockResolvedValue([
      {
        id: GAME_ID_1,
        pgn: '1. e4 1-0',
        userId: USER_ID_1,
        status: AnalysisStatus.PENDING,
      },
    ])
    vi.mocked(analysisQueue.add).mockResolvedValue({} as any)

    const app = buildApp()
    const res = await request(app)
      .post('/api/games/batch-analyze')
      .send({ gameIds: [GAME_ID_1, GAME_ID_5] })

    expect(res.status).toBe(202)
    expect(res.body.queued).toBe(1)
    expect(res.body.skipped).toBe(1)
  })

  it('returns 202 with all skipped when all games are already completed', async () => {
    prisma.game.findMany.mockResolvedValue([
      {
        id: GAME_ID_1,
        pgn: '1. e4 1-0',
        userId: USER_ID_1,
        status: AnalysisStatus.COMPLETED,
      },
      {
        id: GAME_ID_2,
        pgn: '1. d4 1-0',
        userId: USER_ID_1,
        status: AnalysisStatus.IN_PROGRESS,
      },
    ])

    const app = buildApp()
    const res = await request(app)
      .post('/api/games/batch-analyze')
      .send({ gameIds: [GAME_ID_1, GAME_ID_2] })

    expect(res.status).toBe(202)
    expect(res.body.queued).toBe(0)
    expect(res.body.skipped).toBe(2)
  })
})
