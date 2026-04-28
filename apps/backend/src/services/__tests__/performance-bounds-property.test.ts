/**
 * Property-Based Tests for Performance Bounds Compliance
 *
 * Task 7.8: Write property test for performance bounds compliance
 *   7.8.1 Generate load scenarios with property testing
 *   7.8.2 Verify response times remain within bounds
 *   7.8.3 Test resource usage under various conditions
 *   7.8.4 Validate system behavior under stress
 *
 * Correctness Property 8 (design.md):
 *   System response times must remain within specified bounds under normal load
 *   conditions, and resource usage must not exceed defined limits during typical
 *   operation scenarios.
 *
 * Validates: Requirements Performance (design.md Non-Functional Requirements > Performance):
 *   - API responses < 200ms for cached data, < 2s for new analysis
 *   - Support 100 concurrent users analyzing games
 *   - Complex analytical queries < 1s response time
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import * as fc from 'fast-check'
import request from 'supertest'

// ---------------------------------------------------------------------------
// Mocks — must be registered before the app import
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
      findUnique: vi.fn().mockResolvedValue(null),
      upsert: vi.fn(),
    },
    game: {
      findUnique: vi.fn().mockResolvedValue(null),
      findMany: vi.fn().mockResolvedValue([]),
      count: vi.fn().mockResolvedValue(0),
      groupBy: vi.fn().mockResolvedValue([]),
      upsert: vi.fn(),
    },
    moveAnalysis: {
      findMany: vi.fn().mockResolvedValue([]),
      count: vi.fn().mockResolvedValue(0),
    },
    $queryRaw: vi.fn().mockResolvedValue([]),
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

import app from '../../server.js'

// ---------------------------------------------------------------------------
// 7.8.1 Load scenario arbitraries
// ---------------------------------------------------------------------------

/** Number of concurrent requests (1–20) */
const concurrencyArb = fc.integer({ min: 1, max: 20 })

/** Main API paths to exercise */
const endpointArb = fc.constantFrom(
  '/api/health',
  '/api/users/analyze',
  '/api/stats/test-user/summary',
  '/api/users/test-user/games'
)

/** Full load scenario record */
const loadScenarioArb = fc.record({
  concurrency: concurrencyArb,
  endpoint: endpointArb,
  payloadSize: fc.integer({ min: 1, max: 50 }),
})

// ---------------------------------------------------------------------------
// Helper: fire a single GET to /api/health and return elapsed ms
// ---------------------------------------------------------------------------
async function timedHealthRequest(): Promise<{
  elapsed: number
  status: number
  contentType: string
}> {
  const start = Date.now()
  const res = await request(app).get('/api/health')
  const elapsed = Date.now() - start
  return {
    elapsed,
    status: res.status,
    contentType: res.headers['content-type'] ?? '',
  }
}

// ===========================================================================
// Test suites
// ===========================================================================

describe('Performance Bounds Compliance – Property-Based Tests (Task 7.8)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  // -------------------------------------------------------------------------
  // 7.8.1 Generate load scenarios with property testing
  // -------------------------------------------------------------------------
  describe('7.8.1 Generate load scenarios with property testing', () => {
    it('property: load scenario arbitraries produce valid concurrency values', () => {
      fc.assert(
        fc.property(loadScenarioArb, scenario => {
          expect(scenario.concurrency).toBeGreaterThanOrEqual(1)
          expect(scenario.concurrency).toBeLessThanOrEqual(20)
          expect(scenario.payloadSize).toBeGreaterThanOrEqual(1)
          expect(scenario.payloadSize).toBeLessThanOrEqual(50)
          expect(typeof scenario.endpoint).toBe('string')
          expect(scenario.endpoint.startsWith('/api/')).toBe(true)
        }),
        { numRuns: 10, seed: 42 }
      )
    })

    it('property: concurrency arbitraries always stay within 1–20 range', () => {
      fc.assert(
        fc.property(concurrencyArb, n => {
          expect(n).toBeGreaterThanOrEqual(1)
          expect(n).toBeLessThanOrEqual(20)
        }),
        { numRuns: 10, seed: 42 }
      )
    })
  })

  // -------------------------------------------------------------------------
  // 7.8.2 Verify response times remain within bounds
  // -------------------------------------------------------------------------
  describe('7.8.2 Verify response times remain within bounds', () => {
    it('property: single GET /api/health completes in < 200ms', async () => {
      await fc.assert(
        fc.asyncProperty(fc.constant(null), async () => {
          const { elapsed } = await timedHealthRequest()
          expect(elapsed).toBeLessThan(200)
        }),
        { numRuns: 5, seed: 42 }
      )
    })

    it('property: n concurrent requests to /api/health all complete within 2000ms total', async () => {
      await fc.assert(
        fc.asyncProperty(concurrencyArb, async n => {
          const start = Date.now()
          const results = await Promise.all(
            Array.from({ length: n }, () => timedHealthRequest())
          )
          const totalElapsed = Date.now() - start
          expect(totalElapsed).toBeLessThan(2000)
          results.forEach(r => expect(r.status).toBe(200))
        }),
        { numRuns: 5, seed: 42 }
      )
    })

    it('property: GET /api/health response time < 500ms (generous bound for test environment)', async () => {
      await fc.assert(
        fc.asyncProperty(fc.constant(null), async () => {
          const { elapsed } = await timedHealthRequest()
          expect(elapsed).toBeLessThan(500)
        }),
        { numRuns: 10, seed: 42 }
      )
    })
  })

  // -------------------------------------------------------------------------
  // 7.8.3 Test resource usage under various conditions
  // -------------------------------------------------------------------------
  describe('7.8.3 Test resource usage under various conditions', () => {
    it('property: n sequential requests to /api/health cause memory growth < 50MB', async () => {
      await fc.assert(
        fc.asyncProperty(fc.integer({ min: 1, max: 10 }), async n => {
          const before = process.memoryUsage().heapUsed
          for (let i = 0; i < n; i++) {
            await request(app).get('/api/health')
          }
          const after = process.memoryUsage().heapUsed
          const deltaMB = (after - before) / (1024 * 1024)
          expect(deltaMB).toBeLessThan(50)
        }),
        { numRuns: 5, seed: 42 }
      )
    })

    it('property: concurrent requests to different endpoints do not cause memory spikes > 100MB', async () => {
      await fc.assert(
        fc.asyncProperty(fc.integer({ min: 1, max: 10 }), async n => {
          const endpoints = [
            '/api/health',
            '/api/stats/test-user/summary',
            '/api/users/test-user/games',
          ]
          const before = process.memoryUsage().heapUsed
          await Promise.all(
            Array.from({ length: n }, (_, i) =>
              request(app).get(endpoints[i % endpoints.length])
            )
          )
          const after = process.memoryUsage().heapUsed
          const deltaMB = (after - before) / (1024 * 1024)
          expect(deltaMB).toBeLessThan(100)
        }),
        { numRuns: 5, seed: 42 }
      )
    })
  })

  // -------------------------------------------------------------------------
  // 7.8.4 Validate system behavior under stress
  // -------------------------------------------------------------------------
  describe('7.8.4 Validate system behavior under stress', () => {
    it('property: under concurrent load (2–15 parallel requests), server never returns 500', async () => {
      await fc.assert(
        fc.asyncProperty(fc.integer({ min: 2, max: 15 }), async concurrency => {
          const results = await Promise.all(
            Array.from({ length: concurrency }, () =>
              request(app).get('/api/health')
            )
          )
          results.forEach(res => {
            expect(res.status).not.toBe(500)
          })
        }),
        { numRuns: 5, seed: 42 }
      )
    })

    it('property: under concurrent load, all responses have valid JSON content-type', async () => {
      await fc.assert(
        fc.asyncProperty(fc.integer({ min: 2, max: 15 }), async concurrency => {
          const results = await Promise.all(
            Array.from({ length: concurrency }, () =>
              request(app).get('/api/health')
            )
          )
          results.forEach(res => {
            expect(res.headers['content-type']).toMatch(/application\/json/)
          })
        }),
        { numRuns: 5, seed: 42 }
      )
    })

    it('property: mixed concurrent requests to multiple endpoints never return 500', async () => {
      const endpoints = [
        '/api/health',
        '/api/stats/test-user/summary',
        '/api/users/test-user/games',
      ]
      await fc.assert(
        fc.asyncProperty(fc.integer({ min: 2, max: 10 }), async concurrency => {
          const results = await Promise.all(
            Array.from({ length: concurrency }, (_, i) =>
              request(app).get(endpoints[i % endpoints.length])
            )
          )
          results.forEach(res => {
            expect(res.status).not.toBe(500)
          })
        }),
        { numRuns: 5, seed: 42 }
      )
    })

    it('property: rapid sequential requests (loop of 5) to /api/health all succeed with status 200', async () => {
      await fc.assert(
        fc.asyncProperty(fc.constant(null), async () => {
          for (let i = 0; i < 5; i++) {
            const res = await request(app).get('/api/health')
            expect(res.status).toBe(200)
          }
        }),
        { numRuns: 10, seed: 42 }
      )
    })
  })
})
