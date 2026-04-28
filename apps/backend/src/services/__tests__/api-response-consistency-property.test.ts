/**
 * Property-Based Tests for API Response Consistency
 *
 * Task 7.6: Write property test for API response consistency
 *   7.6.1 Generate API requests with property testing
 *   7.6.2 Verify response schema compliance
 *   7.6.3 Test idempotency of GET requests
 *   7.6.4 Validate error response format consistency
 *
 * Correctness Property 6 (design.md):
 *   All API endpoints must return responses conforming to their defined schemas,
 *   and identical requests must produce identical responses when underlying data
 *   has not changed.
 *
 * Validates: Requirements 7.1, 7.2
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import * as fc from 'fast-check'
import request from 'supertest'

// ---------------------------------------------------------------------------
// Hoisted mock handles — declared before vi.mock() calls so they are
// accessible both inside the factory closures and in the test body.
// ---------------------------------------------------------------------------

const {
  mockUserFindUnique,
  mockGameFindUnique,
  mockGameFindMany,
  mockGameCount,
  mockGameGroupBy,
  mockMoveAnalysisFindMany,
  mockMoveAnalysisCount,
  mockQueryRaw,
} = vi.hoisted(() => ({
  mockUserFindUnique: vi.fn(),
  mockGameFindUnique: vi.fn(),
  mockGameFindMany: vi.fn().mockResolvedValue([]),
  mockGameCount: vi.fn().mockResolvedValue(0),
  mockGameGroupBy: vi.fn().mockResolvedValue([]),
  mockMoveAnalysisFindMany: vi.fn().mockResolvedValue([]),
  mockMoveAnalysisCount: vi.fn().mockResolvedValue(0),
  mockQueryRaw: vi.fn().mockResolvedValue([]),
}))

// ---------------------------------------------------------------------------
// Mocks
// ---------------------------------------------------------------------------

vi.mock('ioredis', () => {
  const Redis = vi.fn(() => ({
    on: vi.fn(),
    get: vi.fn().mockResolvedValue(null),
    set: vi.fn().mockResolvedValue('OK'),
    setex: vi.fn().mockResolvedValue('OK'),
    del: vi.fn().mockResolvedValue(1),
    keys: vi.fn().mockResolvedValue([]),
    ping: vi.fn().mockResolvedValue('PONG'),
  }))
  return { default: Redis }
})

vi.mock('@prisma/client', () => {
  const PrismaClient = vi.fn(() => ({
    user: {
      findUnique: mockUserFindUnique,
      upsert: vi.fn(),
    },
    game: {
      findUnique: mockGameFindUnique,
      findMany: mockGameFindMany,
      count: mockGameCount,
      groupBy: mockGameGroupBy,
      upsert: vi.fn(),
    },
    moveAnalysis: {
      findMany: mockMoveAnalysisFindMany,
      count: mockMoveAnalysisCount,
    },
    $queryRaw: mockQueryRaw,
  }))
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
  const MoveClassification = {
    EXCELLENT: 'EXCELLENT',
    GOOD: 'GOOD',
    INACCURACY: 'INACCURACY',
    MISTAKE: 'MISTAKE',
    BLUNDER: 'BLUNDER',
  }
  const PieceColor = { WHITE: 'WHITE', BLACK: 'BLACK' }
  const Prisma = {
    sql: (strings: TemplateStringsArray, ...values: unknown[]) => ({
      strings,
      values,
    }),
  }
  return {
    PrismaClient,
    AnalysisStatus,
    GameResult,
    MoveClassification,
    PieceColor,
    Prisma,
  }
})

vi.mock('../../services/chesscom-api.js', () => {
  class ChesscomRateLimitError extends Error {
    retryAfter: number
    constructor(message: string, retryAfter: number) {
      super(message)
      this.name = 'ChesscomRateLimitError'
      this.retryAfter = retryAfter
    }
  }
  const chesscomApi = {
    instance: {
      validateUsername: vi.fn().mockResolvedValue(false),
      getPlayerGames: vi
        .fn()
        .mockResolvedValue({ games: [], totalCount: 0, hasMore: false }),
    },
  }
  return { chesscomApi, ChesscomRateLimitError }
})

vi.mock('../../services/queue.js', () => ({
  analysisQueue: {
    add: vi.fn().mockResolvedValue({ id: 'job-1' }),
    getJobCounts: vi.fn().mockResolvedValue({
      pending: 0,
      active: 0,
      completed: 0,
      failed: 0,
      waiting: 0,
    }),
  },
  JOB_TYPES: { ANALYZE_GAME: 'ANALYZE_GAME', ANALYZE_BATCH: 'ANALYZE_BATCH' },
}))

vi.mock('../../services/analysis-worker.js', () => ({
  startAnalysisWorker: vi.fn(),
}))

// Disable rate limiting in tests
vi.mock('express-rate-limit', () => ({
  default: vi.fn(
    () => (_req: unknown, _res: unknown, next: () => void) => next()
  ),
  rateLimit: vi.fn(
    () => (_req: unknown, _res: unknown, next: () => void) => next()
  ),
}))

vi.mock('../../services/cache-service.js', () => {
  const CACHE_TTLS = {
    summary: 300,
    trends: 600,
    openings: 900,
    comparison: 300,
  }
  const CacheService = vi.fn(() => ({
    getOrSet: vi
      .fn()
      .mockImplementation((_key: string, factory: () => Promise<unknown>) =>
        factory()
      ),
    get: vi.fn().mockResolvedValue(null),
    set: vi.fn().mockResolvedValue(undefined),
    del: vi.fn().mockResolvedValue(undefined),
    invalidatePattern: vi.fn().mockResolvedValue(undefined),
    invalidateUserStats: vi.fn().mockResolvedValue(undefined),
  }))
  const createCacheService = vi.fn((_redis: unknown) => new CacheService())
  return { CacheService, CACHE_TTLS, createCacheService }
})

vi.mock('../../services/query-optimizer.js', () => ({
  querySummaryAggregate: vi.fn().mockResolvedValue([]),
  queryTrendsAggregate: vi.fn().mockResolvedValue([]),
  queryOpeningsAggregate: vi.fn().mockResolvedValue([]),
}))

vi.mock('../../services/stats-calculator.js', () => ({
  calcComparisonMetrics: vi.fn().mockReturnValue({
    byColor: {
      white: { games: 0, winRate: null, averageAccuracy: null },
      black: { games: 0, winRate: null, averageAccuracy: null },
    },
    byTimeControl: [],
  }),
  calcAccuracy: vi.fn().mockReturnValue(null),
  calcMoveDistribution: vi.fn().mockReturnValue({
    total: 0,
    excellent: 0,
    good: 0,
    inaccuracy: 0,
    mistake: 0,
    blunder: 0,
    excellentPct: 0,
    goodPct: 0,
    inaccuracyPct: 0,
    mistakePct: 0,
    blunderPct: 0,
  }),
  getPeriodKey: vi.fn().mockReturnValue('2024-01'),
}))

// Import app AFTER mocks are registered
import app from '../../server.js'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeUser(id: string, username = 'testuser') {
  return { id, username, createdAt: new Date(), updatedAt: new Date() }
}

function makeGame(id: string, userId: string) {
  return {
    id,
    chesscomId: `cc-${id}`,
    userId,
    white: 'playerA',
    black: 'playerB',
    whiteRating: 1500,
    blackRating: 1480,
    result: 'WHITE_WIN',
    timeControl: 'blitz',
    date: new Date('2024-01-01'),
    pgn: '[Event "Test"]\n1. e4 e5 1-0',
    status: 'COMPLETED',
    createdAt: new Date(),
    updatedAt: new Date(),
    moves: [],
  }
}

// ---------------------------------------------------------------------------
// Arbitraries
// ---------------------------------------------------------------------------

const validUserIdArb = fc.uuid()
const validGameIdArb = fc.uuid()
const invalidUsernameArb = fc.oneof(
  fc.constant(''),
  fc.constant('ab'),
  fc.string({ minLength: 26, maxLength: 50 }),
  fc.constant('user name'),
  fc.constant('user@name')
)
const pageArb = fc.integer({ min: 1, max: 100 })
const limitArb = fc.integer({ min: 1, max: 100 })
const periodArb = fc.constantFrom('week', 'month', 'year')
const tooManyGameIdsArb = fc.array(fc.uuid(), { minLength: 51, maxLength: 60 })

// ---------------------------------------------------------------------------
// Test suites
// ---------------------------------------------------------------------------

describe('API Response Consistency – Property-Based Tests (Task 7.6)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Reset to safe defaults
    mockUserFindUnique.mockResolvedValue(null)
    mockGameFindUnique.mockResolvedValue(null)
    mockGameFindMany.mockResolvedValue([])
    mockGameCount.mockResolvedValue(0)
    mockGameGroupBy.mockResolvedValue([])
    mockMoveAnalysisFindMany.mockResolvedValue([])
    mockMoveAnalysisCount.mockResolvedValue(0)
    mockQueryRaw.mockResolvedValue([])
  })

  // -------------------------------------------------------------------------
  // 7.6.1 Generate API requests with property testing
  // -------------------------------------------------------------------------
  describe('7.6.1 Generate API requests with property testing', () => {
    it('property: GET /api/users/:userId/status with any UUID returns 200 or 404, never 500', async () => {
      await fc.assert(
        fc.asyncProperty(validUserIdArb, async userId => {
          const res = await request(app).get(`/api/users/${userId}/status`)
          expect([200, 404]).toContain(res.status)
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: GET /api/games/:gameId with any UUID returns 200 or 404, never 500', async () => {
      await fc.assert(
        fc.asyncProperty(validGameIdArb, async gameId => {
          const res = await request(app).get(`/api/games/${gameId}`)
          expect([200, 404]).toContain(res.status)
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: GET /api/stats/:userId/summary with any UUID returns 200 or 404, never 500', async () => {
      await fc.assert(
        fc.asyncProperty(validUserIdArb, async userId => {
          const res = await request(app).get(`/api/stats/${userId}/summary`)
          expect([200, 404]).toContain(res.status)
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: GET /api/health never returns 500', async () => {
      await fc.assert(
        fc.asyncProperty(fc.constant(null), async () => {
          const res = await request(app).get('/api/health')
          expect(res.status).not.toBe(500)
        }),
        { numRuns: 10, seed: 42 }
      )
    })

    it('property: GET /api/metrics always returns 200', async () => {
      await fc.assert(
        fc.asyncProperty(fc.constant(null), async () => {
          const res = await request(app).get('/api/metrics')
          expect(res.status).toBe(200)
        }),
        { numRuns: 10, seed: 42 }
      )
    })
  })

  // -------------------------------------------------------------------------
  // 7.6.2 Verify response schema compliance
  // -------------------------------------------------------------------------
  describe('7.6.2 Verify response schema compliance', () => {
    it('property: GET /api/health response always has status, timestamp, version, uptime, checks', async () => {
      await fc.assert(
        fc.asyncProperty(fc.constant(null), async () => {
          const res = await request(app).get('/api/health')
          expect(res.body).toHaveProperty('status')
          expect(res.body).toHaveProperty('timestamp')
          expect(res.body).toHaveProperty('version')
          expect(res.body).toHaveProperty('uptime')
          expect(res.body).toHaveProperty('checks')
        }),
        { numRuns: 10, seed: 42 }
      )
    })

    it('property: GET /api/metrics response always has timestamp, process, application', async () => {
      await fc.assert(
        fc.asyncProperty(fc.constant(null), async () => {
          const res = await request(app).get('/api/metrics')
          expect(res.body).toHaveProperty('timestamp')
          expect(res.body).toHaveProperty('process')
          expect(res.body).toHaveProperty('application')
        }),
        { numRuns: 10, seed: 42 }
      )
    })

    it('property: GET /api/users/:userId/status 404 response always has error.message', async () => {
      await fc.assert(
        fc.asyncProperty(validUserIdArb, async userId => {
          mockUserFindUnique.mockResolvedValue(null)
          const res = await request(app).get(`/api/users/${userId}/status`)
          expect(res.status).toBe(404)
          expect(res.body).toHaveProperty('error')
          expect(res.body.error).toHaveProperty('message')
          expect(typeof res.body.error.message).toBe('string')
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: GET /api/users/:userId/games 200 response has games array and pagination object', async () => {
      await fc.assert(
        fc.asyncProperty(
          validUserIdArb,
          pageArb,
          limitArb,
          async (userId, page, limit) => {
            mockUserFindUnique.mockResolvedValue(makeUser(userId))
            mockGameFindMany.mockResolvedValue([])
            mockGameCount.mockResolvedValue(0)
            const res = await request(app)
              .get(`/api/users/${userId}/games`)
              .query({ page, limit })
            expect(res.status).toBe(200)
            expect(Array.isArray(res.body.games)).toBe(true)
            expect(res.body).toHaveProperty('pagination')
            expect(res.body.pagination).toHaveProperty('page')
            expect(res.body.pagination).toHaveProperty('limit')
            expect(res.body.pagination).toHaveProperty('total')
            expect(res.body.pagination).toHaveProperty('totalPages')
          }
        ),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: GET /api/games/:gameId 200 response has gameId and metadata fields', async () => {
      await fc.assert(
        fc.asyncProperty(validGameIdArb, async gameId => {
          mockGameFindUnique.mockResolvedValue(makeGame(gameId, 'user-123'))
          const res = await request(app).get(`/api/games/${gameId}`)
          expect(res.status).toBe(200)
          expect(res.body).toHaveProperty('gameId')
          expect(res.body).toHaveProperty('metadata')
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: GET /api/games/:gameId/moves 200 response has moves array and pagination', async () => {
      await fc.assert(
        fc.asyncProperty(validGameIdArb, async gameId => {
          mockGameFindUnique.mockResolvedValue(makeGame(gameId, 'user-123'))
          mockMoveAnalysisFindMany.mockResolvedValue([])
          mockMoveAnalysisCount.mockResolvedValue(0)
          const res = await request(app).get(`/api/games/${gameId}/moves`)
          expect(res.status).toBe(200)
          expect(Array.isArray(res.body.moves)).toBe(true)
          expect(res.body).toHaveProperty('pagination')
          expect(res.body.pagination).toHaveProperty('page')
          expect(res.body.pagination).toHaveProperty('limit')
          expect(res.body.pagination).toHaveProperty('total')
          expect(res.body.pagination).toHaveProperty('totalPages')
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: GET /api/stats/:userId/summary 200 response has userId, username, summary', async () => {
      await fc.assert(
        fc.asyncProperty(validUserIdArb, async userId => {
          mockUserFindUnique.mockResolvedValue(makeUser(userId))
          mockGameCount.mockResolvedValue(0)
          mockQueryRaw.mockResolvedValue([])
          const res = await request(app).get(`/api/stats/${userId}/summary`)
          expect(res.status).toBe(200)
          expect(res.body).toHaveProperty('userId')
          expect(res.body).toHaveProperty('username')
          expect(res.body).toHaveProperty('summary')
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: GET /api/stats/:userId/trends 200 response has userId, period, trends array', async () => {
      await fc.assert(
        fc.asyncProperty(validUserIdArb, periodArb, async (userId, period) => {
          mockUserFindUnique.mockResolvedValue(makeUser(userId))
          mockQueryRaw.mockResolvedValue([])
          const res = await request(app)
            .get(`/api/stats/${userId}/trends`)
            .query({ period })
          expect(res.status).toBe(200)
          expect(res.body).toHaveProperty('userId')
          expect(res.body).toHaveProperty('period')
          expect(Array.isArray(res.body.trends)).toBe(true)
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: GET /api/stats/:userId/openings 200 response has userId and openings array', async () => {
      await fc.assert(
        fc.asyncProperty(validUserIdArb, async userId => {
          mockUserFindUnique.mockResolvedValue(makeUser(userId))
          mockQueryRaw.mockResolvedValue([])
          const res = await request(app).get(`/api/stats/${userId}/openings`)
          expect(res.status).toBe(200)
          expect(res.body).toHaveProperty('userId')
          expect(Array.isArray(res.body.openings)).toBe(true)
        }),
        { numRuns: 50, seed: 42 }
      )
    })
  })

  // -------------------------------------------------------------------------
  // 7.6.3 Test idempotency of GET requests
  // -------------------------------------------------------------------------
  describe('7.6.3 Test idempotency of GET requests', () => {
    it('property: two identical GET /api/health requests return same status and version', async () => {
      await fc.assert(
        fc.asyncProperty(fc.constant(null), async () => {
          const [r1, r2] = await Promise.all([
            request(app).get('/api/health'),
            request(app).get('/api/health'),
          ])
          expect(r1.body.status).toBe(r2.body.status)
          expect(r1.body.version).toBe(r2.body.version)
        }),
        { numRuns: 10, seed: 42 }
      )
    })

    it('property: two identical GET /api/users/:userId/status requests return same body', async () => {
      await fc.assert(
        fc.asyncProperty(validUserIdArb, async userId => {
          mockUserFindUnique.mockResolvedValue(null)
          const [r1, r2] = await Promise.all([
            request(app).get(`/api/users/${userId}/status`),
            request(app).get(`/api/users/${userId}/status`),
          ])
          expect(r1.status).toBe(r2.status)
          expect(r1.body).toEqual(r2.body)
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: two identical GET /api/games/:gameId requests return same body', async () => {
      await fc.assert(
        fc.asyncProperty(validGameIdArb, async gameId => {
          mockGameFindUnique.mockResolvedValue(null)
          const [r1, r2] = await Promise.all([
            request(app).get(`/api/games/${gameId}`),
            request(app).get(`/api/games/${gameId}`),
          ])
          expect(r1.status).toBe(r2.status)
          expect(r1.body).toEqual(r2.body)
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: two identical GET /api/stats/:userId/summary requests return same body', async () => {
      await fc.assert(
        fc.asyncProperty(validUserIdArb, async userId => {
          mockUserFindUnique.mockResolvedValue(null)
          const [r1, r2] = await Promise.all([
            request(app).get(`/api/stats/${userId}/summary`),
            request(app).get(`/api/stats/${userId}/summary`),
          ])
          expect(r1.status).toBe(r2.status)
          expect(r1.body).toEqual(r2.body)
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: two identical GET /api/stats/:userId/trends requests return same body', async () => {
      await fc.assert(
        fc.asyncProperty(validUserIdArb, periodArb, async (userId, period) => {
          mockUserFindUnique.mockResolvedValue(null)
          const [r1, r2] = await Promise.all([
            request(app).get(`/api/stats/${userId}/trends`).query({ period }),
            request(app).get(`/api/stats/${userId}/trends`).query({ period }),
          ])
          expect(r1.status).toBe(r2.status)
          expect(r1.body).toEqual(r2.body)
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: two identical GET /api/users/:userId/games requests with same pagination return same body', async () => {
      await fc.assert(
        fc.asyncProperty(
          validUserIdArb,
          pageArb,
          limitArb,
          async (userId, page, limit) => {
            mockUserFindUnique.mockResolvedValue(null)
            const [r1, r2] = await Promise.all([
              request(app)
                .get(`/api/users/${userId}/games`)
                .query({ page, limit }),
              request(app)
                .get(`/api/users/${userId}/games`)
                .query({ page, limit }),
            ])
            expect(r1.status).toBe(r2.status)
            expect(r1.body).toEqual(r2.body)
          }
        ),
        { numRuns: 50, seed: 42 }
      )
    })
  })

  // -------------------------------------------------------------------------
  // 7.6.4 Validate error response format consistency
  // -------------------------------------------------------------------------
  describe('7.6.4 Validate error response format consistency', () => {
    it('property: POST /api/users/analyze with invalid username always returns 400 with error.message', async () => {
      await fc.assert(
        fc.asyncProperty(invalidUsernameArb, async username => {
          const res = await request(app)
            .post('/api/users/analyze')
            .send({ username })
          expect(res.status).toBe(400)
          expect(res.body).toHaveProperty('error')
          expect(res.body.error).toHaveProperty('message')
          expect(typeof res.body.error.message).toBe('string')
          expect(res.body.error.message.length).toBeGreaterThan(0)
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: POST /api/users/analyze with missing username always returns 400 with error.message', async () => {
      await fc.assert(
        fc.asyncProperty(fc.constant({}), async body => {
          const res = await request(app).post('/api/users/analyze').send(body)
          expect(res.status).toBe(400)
          expect(res.body).toHaveProperty('error')
          expect(res.body.error).toHaveProperty('message')
          expect(typeof res.body.error.message).toBe('string')
          expect(res.body.error.message.length).toBeGreaterThan(0)
        }),
        { numRuns: 10, seed: 42 }
      )
    })

    it('property: GET /api/users/:userId/status with non-existent userId returns 404 with error.message', async () => {
      await fc.assert(
        fc.asyncProperty(validUserIdArb, async userId => {
          mockUserFindUnique.mockResolvedValue(null)
          const res = await request(app).get(`/api/users/${userId}/status`)
          expect(res.status).toBe(404)
          expect(res.body).toHaveProperty('error')
          expect(res.body.error).toHaveProperty('message')
          expect(typeof res.body.error.message).toBe('string')
          expect(res.body.error.message.length).toBeGreaterThan(0)
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: GET /api/games/:gameId with non-existent gameId returns 404 with error.message', async () => {
      await fc.assert(
        fc.asyncProperty(validGameIdArb, async gameId => {
          mockGameFindUnique.mockResolvedValue(null)
          const res = await request(app).get(`/api/games/${gameId}`)
          expect(res.status).toBe(404)
          expect(res.body).toHaveProperty('error')
          expect(res.body.error).toHaveProperty('message')
          expect(typeof res.body.error.message).toBe('string')
          expect(res.body.error.message.length).toBeGreaterThan(0)
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: GET /api/stats/:userId/summary with non-existent userId returns 404 with error.message', async () => {
      await fc.assert(
        fc.asyncProperty(validUserIdArb, async userId => {
          mockUserFindUnique.mockResolvedValue(null)
          const res = await request(app).get(`/api/stats/${userId}/summary`)
          expect(res.status).toBe(404)
          expect(res.body).toHaveProperty('error')
          expect(res.body.error).toHaveProperty('message')
          expect(typeof res.body.error.message).toBe('string')
          expect(res.body.error.message.length).toBeGreaterThan(0)
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: POST /api/games/batch-analyze with empty array returns 400 with error.message', async () => {
      await fc.assert(
        fc.asyncProperty(fc.constant([]), async gameIds => {
          const res = await request(app)
            .post('/api/games/batch-analyze')
            .send({ gameIds })
          expect(res.status).toBe(400)
          expect(res.body).toHaveProperty('error')
          expect(res.body.error).toHaveProperty('message')
          expect(typeof res.body.error.message).toBe('string')
          expect(res.body.error.message.length).toBeGreaterThan(0)
        }),
        { numRuns: 10, seed: 42 }
      )
    })

    it('property: POST /api/games/batch-analyze with >50 gameIds returns 400 with error.message', async () => {
      await fc.assert(
        fc.asyncProperty(tooManyGameIdsArb, async gameIds => {
          const res = await request(app)
            .post('/api/games/batch-analyze')
            .send({ gameIds })
          expect(res.status).toBe(400)
          expect(res.body).toHaveProperty('error')
          expect(res.body.error).toHaveProperty('message')
          expect(typeof res.body.error.message).toBe('string')
          expect(res.body.error.message.length).toBeGreaterThan(0)
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: POST /api/games/batch-analyze with non-string gameIds returns 400 with error.message', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.array(fc.integer({ min: 1, max: 999 }), {
            minLength: 1,
            maxLength: 10,
          }),
          async gameIds => {
            const res = await request(app)
              .post('/api/games/batch-analyze')
              .send({ gameIds })
            expect(res.status).toBe(400)
            expect(res.body).toHaveProperty('error')
            expect(res.body.error).toHaveProperty('message')
            expect(typeof res.body.error.message).toBe('string')
            expect(res.body.error.message.length).toBeGreaterThan(0)
          }
        ),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: all error responses have consistent shape { error: { message: string } }', async () => {
      // Only use requests that go through the errorHandler middleware (not the 404 catch-all)
      const errorRequests = [
        () => request(app).post('/api/users/analyze').send({ username: '' }),
        () => request(app).post('/api/users/analyze').send({}),
        () =>
          request(app).post('/api/games/batch-analyze').send({ gameIds: [] }),
        () => {
          mockUserFindUnique.mockResolvedValue(null)
          return request(app).get(
            `/api/users/${fc.sample(fc.uuid(), 1)[0]}/status`
          )
        },
        () => {
          mockGameFindUnique.mockResolvedValue(null)
          return request(app).get(`/api/games/${fc.sample(fc.uuid(), 1)[0]}`)
        },
        () => {
          mockUserFindUnique.mockResolvedValue(null)
          return request(app).get(
            `/api/stats/${fc.sample(fc.uuid(), 1)[0]}/summary`
          )
        },
      ]

      await fc.assert(
        fc.asyncProperty(
          fc.integer({ min: 0, max: errorRequests.length - 1 }),
          async idx => {
            const res = await errorRequests[idx]()
            expect(res.body).toHaveProperty('error')
            expect(typeof res.body.error).toBe('object')
            expect(res.body.error).not.toBeNull()
            expect(res.body.error).toHaveProperty('message')
            expect(typeof res.body.error.message).toBe('string')
          }
        ),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: error message field is always a non-empty string', async () => {
      await fc.assert(
        fc.asyncProperty(invalidUsernameArb, async username => {
          const res = await request(app)
            .post('/api/users/analyze')
            .send({ username })
          expect(res.status).toBe(400)
          expect(typeof res.body.error.message).toBe('string')
          expect(res.body.error.message.trim().length).toBeGreaterThan(0)
        }),
        { numRuns: 50, seed: 42 }
      )
    })
  })
})
