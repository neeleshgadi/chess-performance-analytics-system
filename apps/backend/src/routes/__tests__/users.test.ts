/**
 * Unit tests for /api/users endpoints.
 * Prisma, chesscom-api, and queue are mocked so no real DB/network is needed.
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
  const GameResult = {
    WHITE_WIN: 'WHITE_WIN',
    BLACK_WIN: 'BLACK_WIN',
    DRAW: 'DRAW',
  }
  const mockPrisma = {
    user: {
      findUnique: vi.fn(),
      upsert: vi.fn(),
    },
    game: {
      upsert: vi.fn(),
      findMany: vi.fn(),
      count: vi.fn(),
      groupBy: vi.fn(),
    },
  }
  return {
    PrismaClient: vi.fn(() => mockPrisma),
    AnalysisStatus,
    GameResult,
    Prisma: {},
  }
})

vi.mock('@/services/chesscom-api.js', () => ({
  chesscomApi: {
    instance: {
      validateUsername: vi.fn(),
      getPlayerGames: vi.fn(),
    },
  },
  ChesscomRateLimitError: class ChesscomRateLimitError extends Error {
    constructor(msg: string) {
      super(msg)
      this.name = 'ChesscomRateLimitError'
    }
  },
}))

vi.mock('@/services/queue.js', () => ({
  analysisQueue: {
    add: vi.fn(),
    getJobCounts: vi.fn().mockResolvedValue({
      pending: 0,
      active: 0,
      completed: 0,
      failed: 0,
      waiting: 0,
    }),
  },
  JOB_TYPES: { ANALYZE_GAME: 'ANALYZE_GAME' },
}))

// ---------------------------------------------------------------------------
// Imports after mocks
// ---------------------------------------------------------------------------
import { PrismaClient, AnalysisStatus } from '@prisma/client'
import { chesscomApi, ChesscomRateLimitError } from '@/services/chesscom-api.js'
import { analysisQueue } from '@/services/queue.js'
import { usersRouter } from '../users.js'

// ---------------------------------------------------------------------------
// App factory
// ---------------------------------------------------------------------------
function buildApp() {
  const app = express()
  app.use(express.json())
  app.use('/api/users', usersRouter)
  app.use(errorHandler)
  return app
}

const prisma = new PrismaClient() as any

// ---------------------------------------------------------------------------
// POST /api/users/analyze
// ---------------------------------------------------------------------------

describe('POST /api/users/analyze', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns 400 when username is missing', async () => {
    const app = buildApp()
    const res = await request(app).post('/api/users/analyze').send({})
    expect(res.status).toBe(400)
    expect(res.body.error.message).toMatch(/username/i)
  })

  it('returns 400 when username is too short', async () => {
    const app = buildApp()
    const res = await request(app)
      .post('/api/users/analyze')
      .send({ username: 'ab' })
    expect(res.status).toBe(400)
  })

  it('returns 400 when username contains invalid characters', async () => {
    const app = buildApp()
    const res = await request(app)
      .post('/api/users/analyze')
      .send({ username: 'user name!' })
    expect(res.status).toBe(400)
  })

  it('returns 404 when username does not exist on Chess.com', async () => {
    vi.mocked(chesscomApi.instance.validateUsername).mockResolvedValue(false)
    const app = buildApp()
    const res = await request(app)
      .post('/api/users/analyze')
      .send({ username: 'unknownuser' })
    expect(res.status).toBe(404)
    expect(res.body.error.message).toMatch(/not found on Chess\.com/i)
  })

  it('returns 429 when Chess.com rate limit is hit during validation', async () => {
    vi.mocked(chesscomApi.instance.validateUsername).mockRejectedValue(
      new ChesscomRateLimitError('rate limited')
    )
    const app = buildApp()
    const res = await request(app)
      .post('/api/users/analyze')
      .send({ username: 'validuser' })
    expect(res.status).toBe(429)
  })

  it('returns 202 with queued count on success', async () => {
    vi.mocked(chesscomApi.instance.validateUsername).mockResolvedValue(true)
    vi.mocked(chesscomApi.instance.getPlayerGames).mockResolvedValue({
      games: [
        {
          uuid: 'game-1',
          white: { username: 'validuser', result: 'win', rating: 1500 },
          black: { username: 'opponent', result: 'lose', rating: 1480 },
          pgn: '1. e4 e5 1-0',
          time_control: '600',
          time_class: 'rapid',
          end_time: 1700000000,
        },
      ],
      total: 1,
    })
    prisma.user.upsert.mockResolvedValue({
      id: 'user-1',
      username: 'validuser',
    })
    prisma.game.upsert.mockResolvedValue({
      id: 'game-db-1',
      status: AnalysisStatus.PENDING,
      pgn: '1. e4 e5 1-0',
      userId: 'user-1',
    })
    vi.mocked(analysisQueue.add).mockResolvedValue({} as any)

    const app = buildApp()
    const res = await request(app)
      .post('/api/users/analyze')
      .send({ username: 'validuser' })

    expect(res.status).toBe(202)
    expect(res.body).toHaveProperty('userId', 'user-1')
    expect(res.body).toHaveProperty('totalFetched', 1)
    expect(res.body.message).toMatch(/Sync started/i)
  })

  it('filters games by timeControls when provided', async () => {
    vi.mocked(chesscomApi.instance.validateUsername).mockResolvedValue(true)
    vi.mocked(chesscomApi.instance.getPlayerGames).mockResolvedValue({
      games: [
        {
          uuid: 'g1',
          white: { username: 'validuser', result: 'win', rating: 1500 },
          black: { username: 'opp', result: 'lose', rating: 1480 },
          pgn: '1. e4 1-0',
          time_control: '600',
          time_class: 'rapid',
          end_time: 1700000000,
        },
        {
          uuid: 'g2',
          white: { username: 'validuser', result: 'win', rating: 1500 },
          black: { username: 'opp', result: 'lose', rating: 1480 },
          pgn: '1. d4 1-0',
          time_control: '180',
          time_class: 'blitz',
          end_time: 1700000001,
        },
      ],
      total: 2,
    })
    prisma.user.upsert.mockResolvedValue({
      id: 'user-1',
      username: 'validuser',
    })
    prisma.game.upsert.mockResolvedValue({
      id: 'g-db',
      status: AnalysisStatus.PENDING,
      pgn: '1. e4 1-0',
      userId: 'user-1',
    })
    vi.mocked(analysisQueue.add).mockResolvedValue({} as any)

    const app = buildApp()
    const res = await request(app)
      .post('/api/users/analyze')
      .send({ username: 'validuser', timeControls: ['rapid'] })

    expect(res.status).toBe(202)
    // 2 games fetched, but only 1 matches the 'rapid' filter
    expect(res.body.totalFetched).toBe(1)
  })

  it('returns 502 when Chess.com API fails unexpectedly', async () => {
    vi.mocked(chesscomApi.instance.validateUsername).mockRejectedValue(
      new Error('network error')
    )
    const app = buildApp()
    const res = await request(app)
      .post('/api/users/analyze')
      .send({ username: 'validuser' })
    expect(res.status).toBe(502)
  })
})

// ---------------------------------------------------------------------------
// GET /api/users/:userId/status
// ---------------------------------------------------------------------------

const USER_ID_1 = '11111111-1111-1111-1111-111111111111'
const USER_ID_2 = '22222222-2222-2222-2222-222222222222'

describe('GET /api/users/:userId/status', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns 404 when user does not exist', async () => {
    prisma.user.findUnique.mockResolvedValue(null)
    const app = buildApp()
    const res = await request(app).get(`/api/users/${USER_ID_1}/status`)
    expect(res.status).toBe(404)
  })

  it('returns status counts for a known user', async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: USER_ID_1,
      username: 'alice',
    })
    prisma.game.groupBy.mockResolvedValue([
      { status: 'PENDING', _count: { status: 3 } },
      { status: 'COMPLETED', _count: { status: 10 } },
      { status: 'FAILED', _count: { status: 1 } },
    ])

    const app = buildApp()
    const res = await request(app).get(`/api/users/${USER_ID_1}/status`)

    expect(res.status).toBe(200)
    expect(res.body.userId).toBe(USER_ID_1)
    expect(res.body.status.pending).toBe(3)
    expect(res.body.status.completed).toBe(10)
    expect(res.body.status.failed).toBe(1)
    expect(res.body.status.inProgress).toBe(0)
    expect(res.body.status.total).toBe(14)
    expect(res.body.status).toHaveProperty('queue')
  })

  it('returns all zeros when user has no games', async () => {
    prisma.user.findUnique.mockResolvedValue({ id: USER_ID_2, username: 'bob' })
    prisma.game.groupBy.mockResolvedValue([])

    const app = buildApp()
    const res = await request(app).get(`/api/users/${USER_ID_2}/status`)

    expect(res.status).toBe(200)
    expect(res.body.status.total).toBe(0)
  })
})

// ---------------------------------------------------------------------------
// GET /api/users/:userId/games
// ---------------------------------------------------------------------------

describe('GET /api/users/:userId/games', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns 404 when user does not exist', async () => {
    prisma.user.findUnique.mockResolvedValue(null)
    const app = buildApp()
    const res = await request(app).get(`/api/users/${USER_ID_1}/games`)
    expect(res.status).toBe(404)
  })

  it('returns paginated games for a known user', async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: USER_ID_1,
      username: 'alice',
    })
    prisma.game.findMany.mockResolvedValue([
      {
        id: 'g1',
        chesscomId: 'cc1',
        white: 'alice',
        black: 'bob',
        whiteRating: 1500,
        blackRating: 1480,
        result: 'WHITE_WIN',
        timeControl: '600',
        date: new Date('2024-01-01'),
        status: 'COMPLETED',
      },
    ])
    prisma.game.count.mockResolvedValue(1)

    const app = buildApp()
    const res = await request(app).get(`/api/users/${USER_ID_1}/games`)

    expect(res.status).toBe(200)
    expect(res.body.games).toHaveLength(1)
    expect(res.body.pagination.total).toBe(1)
    expect(res.body.pagination.page).toBe(1)
  })

  it('respects page and limit query params', async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: USER_ID_1,
      username: 'alice',
    })
    prisma.game.findMany.mockResolvedValue([])
    prisma.game.count.mockResolvedValue(50)

    const app = buildApp()
    const res = await request(app).get(
      `/api/users/${USER_ID_1}/games?page=2&limit=10`
    )

    expect(res.status).toBe(200)
    expect(res.body.pagination.page).toBe(2)
    expect(res.body.pagination.limit).toBe(10)
    expect(res.body.pagination.totalPages).toBe(5)
  })

  it('returns 400 for invalid status filter', async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: USER_ID_1,
      username: 'alice',
    })
    const app = buildApp()
    const res = await request(app).get(
      `/api/users/${USER_ID_1}/games?status=INVALID_STATUS`
    )
    expect(res.status).toBe(400)
  })

  it('filters by status when valid status is provided', async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: USER_ID_1,
      username: 'alice',
    })
    prisma.game.findMany.mockResolvedValue([])
    prisma.game.count.mockResolvedValue(0)

    const app = buildApp()
    const res = await request(app).get(
      `/api/users/${USER_ID_1}/games?status=COMPLETED`
    )

    expect(res.status).toBe(200)
    expect(prisma.game.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({ status: 'COMPLETED' }),
      })
    )
  })
})
