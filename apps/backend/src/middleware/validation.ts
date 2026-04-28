/**
 * validation.ts
 *
 * Centralised input validation and sanitisation middleware.
 *
 * 8.1.1 - Comprehensive input validation for all endpoints (Zod schemas)
 * 8.1.2 - SQL injection prevention: all DB access goes through Prisma
 *          parameterised queries; this middleware adds defence-in-depth by
 *          rejecting suspicious patterns before they reach the ORM layer.
 * 8.1.3 - XSS protection: string inputs are stripped of HTML tags and common
 *          XSS payloads. Helmet (server.ts) handles HTTP-header-level protection.
 * 8.1.4 - Rate limiting is applied in server.ts (global) and on individual
 *          expensive routes via the exported `analysisLimiter`.
 */

import { Request, Response, NextFunction } from 'express'
import { z, ZodSchema, ZodError } from 'zod'
import rateLimit from 'express-rate-limit'
import { createError } from './errorHandler.js'

// ---------------------------------------------------------------------------
// Sanitisation helpers (8.1.2 / 8.1.3)
// ---------------------------------------------------------------------------

/** Strip HTML tags and common XSS vectors from a string. */
function stripXss(value: string): string {
  return value
    .replace(/<[^>]*>/g, '') // remove HTML tags
    .replace(/javascript:/gi, '') // remove JS protocol
    .replace(/on\w+\s*=/gi, '') // remove inline event handlers
    .replace(/data:/gi, '') // remove data URIs
    .trim()
}

/**
 * Detect obvious SQL injection patterns.
 * Prisma uses parameterised queries so this is a defence-in-depth check.
 */
const SQL_INJECTION_PATTERN =
  /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|TRUNCATE|ALTER|EXEC|UNION|CAST|CONVERT|DECLARE|SCRIPT)\b|--|;|\/\*|\*\/|xp_)/i

function containsSqlInjection(value: string): boolean {
  return SQL_INJECTION_PATTERN.test(value)
}

/**
 * Zod pre-processor: sanitise a string field before schema validation.
 * Rejects values that look like SQL injection attempts.
 */
const sanitisedString = (maxLength = 255) =>
  z.preprocess(
    val => (typeof val === 'string' ? stripXss(val) : val),
    z
      .string()
      .max(maxLength, `Must be at most ${maxLength} characters`)
      .refine(v => !containsSqlInjection(v), {
        message: 'Input contains disallowed characters or patterns',
      })
  )

// ---------------------------------------------------------------------------
// Reusable field schemas
// ---------------------------------------------------------------------------

/** Chess.com username: 3-25 chars, alphanumeric + underscores/hyphens */
export const usernameSchema = sanitisedString(25).pipe(
  z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      'Username may only contain letters, numbers, underscores, and hyphens'
    )
)

/** Prisma ID — accepts both UUID v4 and cuid (e.g. cmmvzyz7300035aw0vqvcwy8b) */
const idSchema = z
  .string()
  .min(1)
  .max(64)
  .refine(v => !containsSqlInjection(v), { message: 'Invalid ID format' })

/** Positive integer page number */
const pageSchema = z.coerce
  .number()
  .int()
  .min(1, 'Page must be at least 1')
  .default(1)

/** Page size: 1-100 */
const limitSchema = z.coerce
  .number()
  .int()
  .min(1, 'Limit must be at least 1')
  .max(100, 'Limit must be at most 100')
  .default(20)

/** ISO date string YYYY-MM-DD */
const isoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format')
  .refine(v => !isNaN(Date.parse(v)), { message: 'Invalid date' })

// ---------------------------------------------------------------------------
// 8.1.1 - Request body / query schemas for each endpoint group
// ---------------------------------------------------------------------------

/** POST /api/users/analyze */
export const analyzeRequestSchema = z.object({
  username: usernameSchema,
  timeControls: z
    .array(z.enum(['bullet', 'blitz', 'rapid', 'classical', 'daily']))
    .max(5)
    .optional(),
  dateRange: z
    .object({
      start: isoDateSchema.optional(),
      end: isoDateSchema.optional(),
    })
    .optional(),
  maxGames: z.coerce
    .number()
    .int()
    .min(1, 'maxGames must be at least 1')
    .max(500, 'maxGames must be at most 500')
    .optional(),
  autoAnalyze: z.boolean().optional().default(false),
})

/** GET /api/users/:userId/games (query params) */
export const gamesQuerySchema = z.object({
  page: pageSchema,
  limit: limitSchema,
  status: z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED']).optional(),
  timeControl: sanitisedString(50).optional(),
})

/** POST /api/games/batch-analyze */
export const batchAnalyzeSchema = z.object({
  gameIds: z
    .array(idSchema)
    .min(1, 'At least one gameId is required')
    .max(50, 'At most 50 gameIds per request'),
})

/** POST /api/games/analyze-pgn */
export const analyzePgnSchema = z.object({
  pgn: z
    .string()
    .min(1, 'PGN text is required')
    .max(50000, 'PGN text is too large'),
})

/** GET /api/games/:gameId/moves (query params) */
export const movesQuerySchema = z.object({
  page: pageSchema,
  limit: z.coerce.number().int().min(1).max(500).default(20),
  color: z.enum(['WHITE', 'BLACK']).optional(),
  classification: z
    .enum([
      'BRILLIANT',
      'GREAT',
      'BEST',
      'BOOK',
      'MISS',
      'EXCELLENT',
      'GOOD',
      'INACCURACY',
      'MISTAKE',
      'BLUNDER',
    ])
    .optional(),
})

/** GET /api/stats/:userId/trends (query params) */
export const trendsQuerySchema = z.object({
  period: z.enum(['week', 'month', 'year']).default('month'),
  timeControl: sanitisedString(50).optional(),
})

/** GET /api/stats/:userId/openings (query params) */
export const openingsQuerySchema = z.object({
  color: z.enum(['WHITE', 'BLACK']).optional(),
  limit: limitSchema,
})

// ---------------------------------------------------------------------------
// Middleware factories
// ---------------------------------------------------------------------------

/**
 * validate(schema, source)
 *
 * Validates req[source] against the provided Zod schema.
 * On success the parsed (sanitised + coerced) value replaces the original.
 * On failure a 400 response is returned with structured error details.
 */
export function validate<T extends ZodSchema>(
  schema: T,
  source: 'body' | 'query' | 'params' = 'body'
) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[source])

    if (!result.success) {
      const errors = formatZodErrors(result.error)
      next(
        Object.assign(
          createError(
            `Validation failed: ${errors
              .map(e => {
                const prefix =
                  e.field && e.field !== 'root' ? `${e.field}: ` : ''
                return `${prefix}${e.message}`
              })
              .join('; ')}`,
            400
          ),
          { validationErrors: errors }
        )
      )
      return
    }

    // Replace with sanitised / coerced values
    ;(req as any)[source] = result.data
    next()
  }
}

/**
 * validateIdParams(...paramNames)
 *
 * Validates one or more route params as Prisma IDs (cuid or UUID).
 */
export function validateUuidParams(...paramNames: string[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    for (const name of paramNames) {
      const result = idSchema.safeParse(req.params[name])
      if (!result.success) {
        next(createError(`Invalid ${name}`, 400))
        return
      }
    }
    next()
  }
}

// ---------------------------------------------------------------------------
// Error formatting helper
// ---------------------------------------------------------------------------

function formatZodErrors(error: ZodError) {
  return error.errors.map(e => ({
    field: e.path.join('.') || 'root',
    message: e.message,
    code: e.code,
  }))
}

// ---------------------------------------------------------------------------
// 8.1.4 Rate limiting – exported for use on individual expensive routes
// ---------------------------------------------------------------------------

/** Stricter rate limit for expensive analysis endpoints: 20 req / 15 min per IP */
export const analysisLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: {
      message:
        'Too many analysis requests. Please wait before submitting more.',
    },
  },
})

/** Rate limit for profile previews: 50 req / 15 min per IP */
export const previewLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: {
      message: 'Too many preview requests. Please wait.',
    },
  },
})
