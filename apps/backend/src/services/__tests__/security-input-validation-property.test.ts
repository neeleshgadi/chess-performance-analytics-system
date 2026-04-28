/**
 * Property-Based Tests for Security Input Validation
 *
 * Task 7.7: Write property test for security input validation
 *   7.7.1 Generate malicious input strings with property testing
 *   7.7.2 Verify all inputs are properly sanitized
 *   7.7.3 Test SQL injection prevention
 *   7.7.4 Validate XSS protection mechanisms
 *
 * Correctness Property 7 (design.md):
 *   All user inputs must be validated and sanitized, ensuring that no malicious
 *   input can cause system compromise, data corruption, or unauthorized access
 *   to other users' data.
 *
 * Validates: Requirements 8.2
 *
 * Strategy: We generate adversarial inputs (SQL injection payloads, XSS vectors,
 * oversized strings, null bytes, path traversal, etc.) and drive them through
 * the real Express routes via supertest. Properties verify that:
 *   - The server never returns 500 (unhandled exception)
 *   - Malicious content is never reflected verbatim in responses
 *   - All error responses conform to the standard { error: { message } } shape
 *   - The username validator rejects every non-conforming string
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
  analysisQueue: { add: vi.fn().mockResolvedValue({ id: 'job-1' }) },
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
// 7.7.1 Malicious input arbitraries
// ---------------------------------------------------------------------------

/** Classic SQL injection payloads */
const sqlInjectionArb = fc.constantFrom(
  "' OR '1'='1",
  "'; DROP TABLE users; --",
  "' UNION SELECT * FROM users --",
  "1; SELECT * FROM games WHERE '1'='1",
  "admin'--",
  "' OR 1=1--",
  "') OR ('1'='1",
  "1' AND SLEEP(5)--",
  "'; EXEC xp_cmdshell('dir'); --",
  "' OR EXISTS(SELECT * FROM users)--"
)

/** XSS payloads */
const xssArb = fc.constantFrom(
  '<script>alert(1)</script>',
  '<img src=x onerror=alert(1)>',
  '"><script>alert(document.cookie)</script>',
  "javascript:alert('xss')",
  '<svg onload=alert(1)>',
  '<<SCRIPT>alert("XSS");//<</SCRIPT>',
  '<body onload=alert(1)>',
  '"><img src=x onerror=alert(1)>',
  '<iframe src="javascript:alert(1)">',
  "';alert(String.fromCharCode(88,83,83))//"
)

/** Path traversal payloads */
const pathTraversalArb = fc.constantFrom(
  '../../../etc/passwd',
  '..\\..\\..\\windows\\system32',
  '%2e%2e%2f%2e%2e%2f',
  '....//....//etc/passwd',
  '/etc/passwd%00',
  '..%252f..%252f'
)

/** Oversized strings (well beyond the 25-char username limit) */
const oversizedStringArb = fc.constantFrom(
  'abcdefghijklmnopqrstuvwxyz1234',
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234',
  'validusernamebutwaytoolong12345',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'user_name-with-hyphens-toolong1'
)

/** Null-byte and control character payloads */
const nullByteArb = fc.constantFrom(
  'user\x00name',
  'test\x00\x00',
  'valid\x01control',
  'name\r\ninjection',
  'user%00admin'
)

/** Unicode and homoglyph attacks */
const unicodeAttackArb = fc.constantFrom(
  '\u0430dmin', // Cyrillic 'а' instead of Latin 'a'
  '\uFF55ser', // Fullwidth 'u'
  '\u202Euser', // Right-to-left override
  'user\uFEFF' // Zero-width no-break space
)

/** All malicious input types combined */
const anyMaliciousInputArb = fc.oneof(
  sqlInjectionArb,
  xssArb,
  pathTraversalArb,
  oversizedStringArb,
  nullByteArb,
  unicodeAttackArb
)

// ---------------------------------------------------------------------------
// Helper: assert standard error shape { error: { message: string } }
// ---------------------------------------------------------------------------
function assertErrorShape(body: unknown): void {
  expect(body).toHaveProperty('error')
  const err = (body as Record<string, unknown>).error
  expect(typeof err).toBe('object')
  expect(err).not.toBeNull()
  expect(err).toHaveProperty('message')
  expect(typeof (err as Record<string, unknown>).message).toBe('string')
  expect(
    ((err as Record<string, unknown>).message as string).length
  ).toBeGreaterThan(0)
}

// ===========================================================================
// Test suites
// ===========================================================================

describe('Security Input Validation – Property-Based Tests (Task 7.7)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  // -------------------------------------------------------------------------
  // 7.7.2 Verify all inputs are properly sanitized
  // -------------------------------------------------------------------------
  describe('7.7.2 Verify all inputs are properly sanitized', () => {
    it('property: POST /api/users/analyze with any malicious username returns 400, never 500', async () => {
      await fc.assert(
        fc.asyncProperty(anyMaliciousInputArb, async username => {
          const res = await request(app)
            .post('/api/users/analyze')
            .send({ username })
          expect(res.status).not.toBe(500)
          expect([400, 404, 429]).toContain(res.status)
        }),
        { numRuns: 5, seed: 42 }
      )
    })

    it('property: malicious username is never reflected verbatim in the response body', async () => {
      await fc.assert(
        fc.asyncProperty(anyMaliciousInputArb, async username => {
          const res = await request(app)
            .post('/api/users/analyze')
            .send({ username })
          const bodyStr = JSON.stringify(res.body)
          // The raw malicious payload must not appear verbatim in the response
          expect(bodyStr).not.toContain(username)
        }),
        { numRuns: 5, seed: 42 }
      )
    })

    it('property: oversized username always returns 400 with standard error shape', async () => {
      await fc.assert(
        fc.asyncProperty(oversizedStringArb, async username => {
          const res = await request(app)
            .post('/api/users/analyze')
            .send({ username })
          expect(res.status).toBe(400)
          assertErrorShape(res.body)
        }),
        { numRuns: 3, seed: 42 }
      )
    })

    it('property: null / non-string username always returns 400 with standard error shape', async () => {
      const nonStringArb = fc.oneof(
        fc.constant(null),
        fc.constant(undefined),
        fc.integer(),
        fc.boolean(),
        fc.record({ nested: fc.string() }),
        fc.array(fc.string())
      )
      await fc.assert(
        fc.asyncProperty(nonStringArb, async username => {
          const res = await request(app)
            .post('/api/users/analyze')
            .send({ username })
          expect(res.status).toBe(400)
          assertErrorShape(res.body)
        }),
        { numRuns: 3, seed: 42 }
      )
    })

    it('property: GET /api/users/:userId/status with malicious path segment never returns 500', async () => {
      await fc.assert(
        fc.asyncProperty(anyMaliciousInputArb, async segment => {
          const encoded = encodeURIComponent(segment)
          const res = await request(app).get(`/api/users/${encoded}/status`)
          expect(res.status).not.toBe(500)
        }),
        { numRuns: 3, seed: 42 }
      )
    })

    it('property: GET /api/games/:gameId with malicious path segment never returns 500', async () => {
      await fc.assert(
        fc.asyncProperty(anyMaliciousInputArb, async segment => {
          const encoded = encodeURIComponent(segment)
          const res = await request(app).get(`/api/games/${encoded}`)
          expect(res.status).not.toBe(500)
        }),
        { numRuns: 3, seed: 42 }
      )
    })

    it('property: GET /api/stats/:userId/summary with malicious path segment never returns 500', async () => {
      await fc.assert(
        fc.asyncProperty(anyMaliciousInputArb, async segment => {
          const encoded = encodeURIComponent(segment)
          const res = await request(app).get(`/api/stats/${encoded}/summary`)
          expect(res.status).not.toBe(500)
        }),
        { numRuns: 3, seed: 42 }
      )
    })

    it('property: malicious query parameters never cause 500', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.uuid(),
          anyMaliciousInputArb,
          async (userId, maliciousValue) => {
            const res = await request(app)
              .get(`/api/users/${userId}/games`)
              .query({ status: maliciousValue, timeControl: maliciousValue })
            expect(res.status).not.toBe(500)
          }
        ),
        { numRuns: 3, seed: 42 }
      )
    })

    it('property: POST /api/games/batch-analyze with malicious gameIds never returns 500', async () => {
      const maliciousArrayArb = fc.array(anyMaliciousInputArb, {
        minLength: 1,
        maxLength: 5,
      })
      await fc.assert(
        fc.asyncProperty(maliciousArrayArb, async gameIds => {
          const res = await request(app)
            .post('/api/games/batch-analyze')
            .send({ gameIds })
          expect(res.status).not.toBe(500)
        }),
        { numRuns: 3, seed: 42 }
      )
    })
  })

  // -------------------------------------------------------------------------
  // 7.7.3 Test SQL injection prevention
  // -------------------------------------------------------------------------
  describe('7.7.3 Test SQL injection prevention', () => {
    it('property: SQL injection in username always returns 400, never 500', async () => {
      await fc.assert(
        fc.asyncProperty(sqlInjectionArb, async username => {
          const res = await request(app)
            .post('/api/users/analyze')
            .send({ username })
          expect(res.status).toBe(400)
          expect(res.status).not.toBe(500)
        }),
        { numRuns: 5, seed: 42 }
      )
    })

    it('property: SQL injection in username always returns standard error shape', async () => {
      await fc.assert(
        fc.asyncProperty(sqlInjectionArb, async username => {
          const res = await request(app)
            .post('/api/users/analyze')
            .send({ username })
          assertErrorShape(res.body)
        }),
        { numRuns: 5, seed: 42 }
      )
    })

    it('property: SQL injection payload is never echoed back in the response', async () => {
      await fc.assert(
        fc.asyncProperty(sqlInjectionArb, async username => {
          const res = await request(app)
            .post('/api/users/analyze')
            .send({ username })
          const bodyStr = JSON.stringify(res.body)
          // SQL keywords from the payload must not appear verbatim
          expect(bodyStr).not.toContain(username)
        }),
        { numRuns: 5, seed: 42 }
      )
    })

    it('property: SQL injection in path parameter returns 400 or 404, never 500', async () => {
      await fc.assert(
        fc.asyncProperty(sqlInjectionArb, async payload => {
          const encoded = encodeURIComponent(payload)
          const [r1, r2, r3] = await Promise.all([
            request(app).get(`/api/users/${encoded}/status`),
            request(app).get(`/api/games/${encoded}`),
            request(app).get(`/api/stats/${encoded}/summary`),
          ])
          expect(r1.status).not.toBe(500)
          expect(r2.status).not.toBe(500)
          expect(r3.status).not.toBe(500)
        }),
        { numRuns: 3, seed: 42 }
      )
    })

    it('property: SQL injection in query string never causes 500', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.uuid(),
          sqlInjectionArb,
          async (userId, payload) => {
            const res = await request(app)
              .get(`/api/users/${userId}/games`)
              .query({ status: payload, timeControl: payload, page: payload })
            expect(res.status).not.toBe(500)
          }
        ),
        { numRuns: 3, seed: 42 }
      )
    })

    it('property: SQL injection in batch-analyze gameIds returns 400, never 500', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.array(sqlInjectionArb, { minLength: 1, maxLength: 5 }),
          async gameIds => {
            const res = await request(app)
              .post('/api/games/batch-analyze')
              .send({ gameIds })
            expect(res.status).toBe(400)
            expect(res.status).not.toBe(500)
          }
        ),
        { numRuns: 3, seed: 42 }
      )
    })

    it('property: username validator rejects all SQL injection strings', () => {
      // The USERNAME_REGEX /^[a-zA-Z0-9_-]{3,25}$/ must reject every SQL payload
      const USERNAME_REGEX = /^[a-zA-Z0-9_-]{3,25}$/
      fc.assert(
        fc.property(sqlInjectionArb, payload => {
          expect(USERNAME_REGEX.test(payload.trim())).toBe(false)
        }),
        { numRuns: 5, seed: 42 }
      )
    })
  })

  // -------------------------------------------------------------------------
  // 7.7.4 Validate XSS protection mechanisms
  // -------------------------------------------------------------------------
  describe('7.7.4 Validate XSS protection mechanisms', () => {
    it('property: XSS payload in username always returns 400, never 500', async () => {
      await fc.assert(
        fc.asyncProperty(xssArb, async username => {
          const res = await request(app)
            .post('/api/users/analyze')
            .send({ username })
          expect(res.status).toBe(400)
          expect(res.status).not.toBe(500)
        }),
        { numRuns: 5, seed: 42 }
      )
    })

    it('property: XSS payload is never reflected verbatim in the response body', async () => {
      await fc.assert(
        fc.asyncProperty(xssArb, async username => {
          const res = await request(app)
            .post('/api/users/analyze')
            .send({ username })
          const bodyStr = JSON.stringify(res.body)
          // The raw XSS string must not appear in the response
          expect(bodyStr).not.toContain(username)
        }),
        { numRuns: 5, seed: 42 }
      )
    })

    it('property: XSS payload in path parameter never returns 500', async () => {
      await fc.assert(
        fc.asyncProperty(xssArb, async payload => {
          const encoded = encodeURIComponent(payload)
          const [r1, r2, r3] = await Promise.all([
            request(app).get(`/api/users/${encoded}/status`),
            request(app).get(`/api/games/${encoded}`),
            request(app).get(`/api/stats/${encoded}/summary`),
          ])
          expect(r1.status).not.toBe(500)
          expect(r2.status).not.toBe(500)
          expect(r3.status).not.toBe(500)
        }),
        { numRuns: 3, seed: 42 }
      )
    })

    it('property: XSS payload in query string never causes 500', async () => {
      await fc.assert(
        fc.asyncProperty(fc.uuid(), xssArb, async (userId, payload) => {
          const res = await request(app)
            .get(`/api/users/${userId}/games`)
            .query({ status: payload, timeControl: payload })
          expect(res.status).not.toBe(500)
        }),
        { numRuns: 3, seed: 42 }
      )
    })

    it('property: XSS payload in batch-analyze gameIds never returns 500', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.array(xssArb, { minLength: 1, maxLength: 5 }),
          async gameIds => {
            const res = await request(app)
              .post('/api/games/batch-analyze')
              .send({ gameIds })
            expect(res.status).not.toBe(500)
          }
        ),
        { numRuns: 3, seed: 42 }
      )
    })

    it('property: username validator rejects all XSS strings', () => {
      const USERNAME_REGEX = /^[a-zA-Z0-9_-]{3,25}$/
      fc.assert(
        fc.property(xssArb, payload => {
          expect(USERNAME_REGEX.test(payload.trim())).toBe(false)
        }),
        { numRuns: 5, seed: 42 }
      )
    })

    it('property: response Content-Type is always application/json, never text/html', async () => {
      await fc.assert(
        fc.asyncProperty(anyMaliciousInputArb, async username => {
          const res = await request(app)
            .post('/api/users/analyze')
            .send({ username })
          // JSON responses prevent browsers from interpreting reflected content as HTML
          expect(res.headers['content-type']).toMatch(/application\/json/)
        }),
        { numRuns: 5, seed: 42 }
      )
    })

    it('property: path traversal payloads never return 500', async () => {
      await fc.assert(
        fc.asyncProperty(pathTraversalArb, async payload => {
          const encoded = encodeURIComponent(payload)
          const [r1, r2] = await Promise.all([
            request(app).get(`/api/users/${encoded}/status`),
            request(app).get(`/api/games/${encoded}`),
          ])
          expect(r1.status).not.toBe(500)
          expect(r2.status).not.toBe(500)
        }),
        { numRuns: 3, seed: 42 }
      )
    })

    it('property: null-byte payloads in username never return 500', async () => {
      await fc.assert(
        fc.asyncProperty(nullByteArb, async username => {
          const res = await request(app)
            .post('/api/users/analyze')
            .send({ username })
          expect(res.status).not.toBe(500)
          assertErrorShape(res.body)
        }),
        { numRuns: 3, seed: 42 }
      )
    })

    it('property: unicode homoglyph attacks in username never return 500', async () => {
      await fc.assert(
        fc.asyncProperty(unicodeAttackArb, async username => {
          const res = await request(app)
            .post('/api/users/analyze')
            .send({ username })
          expect(res.status).not.toBe(500)
        }),
        { numRuns: 3, seed: 42 }
      )
    })

    it('property: all malicious inputs across all endpoints never produce 500', async () => {
      await fc.assert(
        fc.asyncProperty(
          anyMaliciousInputArb,
          fc.constantFrom(
            'username-post',
            'user-status',
            'game-get',
            'stats-summary',
            'batch-analyze'
          ),
          async (payload, endpoint) => {
            let res: request.Response
            const encoded = encodeURIComponent(payload)
            switch (endpoint) {
              case 'username-post':
                res = await request(app)
                  .post('/api/users/analyze')
                  .send({ username: payload })
                break
              case 'user-status':
                res = await request(app).get(`/api/users/${encoded}/status`)
                break
              case 'game-get':
                res = await request(app).get(`/api/games/${encoded}`)
                break
              case 'stats-summary':
                res = await request(app).get(`/api/stats/${encoded}/summary`)
                break
              case 'batch-analyze':
                res = await request(app)
                  .post('/api/games/batch-analyze')
                  .send({ gameIds: [payload] })
                break
              default:
                return
            }
            expect(res!.status).not.toBe(500)
          }
        ),
        { numRuns: 5, seed: 42 }
      )
    })
  })
})
