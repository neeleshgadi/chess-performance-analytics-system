import { Router, Request, Response } from 'express'
import { AnalysisStatus, Prisma } from '@prisma/client'
import { prisma } from '@/db.js'
import Redis from 'ioredis'
import { asyncHandler, createError } from '@/middleware/errorHandler.js'
import {
  validateUuidParams,
  validate,
  trendsQuerySchema,
  openingsQuerySchema,
} from '@/middleware/validation.js'
import { config } from '@/config/index.js'
import { logger } from '@/utils/logger.js'
import { auditLog } from '@/utils/audit-trail.js'
import {
  calcComparisonMetrics,
  type ComparisonGame,
} from '@/services/chess-intelligence.js'
import { CacheService, CACHE_TTLS } from '@/services/cache-service.js'
import {
  querySummaryAggregate,
  queryTrendsAggregate,
  queryOpeningsAggregate,
} from '@/services/query-optimizer.js'

const router = Router()

// Redis client with graceful error handling
const redis = new Redis(config.redis.url, { lazyConnect: true })
redis.on('error', err => {
  logger.warn('Redis connection error in stats router', { error: err.message })
})

const cache = new CacheService(redis)

// ---------------------------------------------------------------------------
// GET /api/stats/:userId/summary
// ---------------------------------------------------------------------------
router.get(
  '/:userId/summary',
  validateUuidParams('userId'),
  asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { userId } = req.params

    const cacheKey = `stats:summary:${userId}`

    const result = await cache.getOrSet(
      cacheKey,
      async () => {
        const user = await prisma.user.findUnique({ where: { id: userId } })
        if (!user) {
          throw createError(`User with id "${userId}" not found`, 404)
        }

        // Audit trail
        auditLog('STATS_ACCESSED', {
          userId: user.id,
          username: user.username,
          correlationId: (req as any).correlationId,
          meta: { endpoint: 'summary' },
        })

        // Fetch data in parallel
        const [totalGames, rows, last10Raw, trendRows] = await Promise.all([
          prisma.game.count({ where: { userId } }),
          querySummaryAggregate(prisma, userId),
          prisma.$queryRaw<any[]>(Prisma.sql`
            SELECT accuracy FROM games 
            WHERE "userId" = ${userId} AND status = 'COMPLETED'
            ORDER BY date DESC LIMIT 10
          `),
          queryTrendsAggregate(prisma, userId, 'week'),
        ])

        // Trend calculation
        let trend: 'improving' | 'declining' | 'stable' | null = null
        if (last10Raw.length === 10) {
          const accuracies = last10Raw.map(g => g.accuracy ?? 0)
          const last5Avg = accuracies.slice(0, 5).reduce((a, b) => a + b, 0) / 5
          const first5Avg =
            accuracies.slice(5, 10).reduce((a, b) => a + b, 0) / 5

          if (last5Avg > first5Avg + 2) trend = 'improving'
          else if (last5Avg < first5Avg - 2) trend = 'declining'
          else trend = 'stable'
        }

        // Aggregate stats
        let overallBrilliant = 0
        let overallGreat = 0
        let overallBest = 0
        let overallBook = 0
        let overallMiss = 0
        let overallExcellent = 0
        let overallGood = 0
        let overallInaccuracies = 0
        let overallMistakes = 0
        let overallBlunders = 0
        let overallClassifiedMoves = 0
        let overallWins = 0
        let overallGames = 0
        let overallCpLossSum = 0
        let overallCpLossCount = 0

        const statistics = rows.map(row => {
          const games = Number(row.totalGames)
          const wins = Number(row.wins)
          const cpLossSum = row.cpLossSum ?? 0
          const cpLossCount = Number(row.cpLossCount)
          const classifiedMoves = Number(row.classifiedMoves)

          overallGames += games
          overallWins += wins
          overallCpLossSum += Number(cpLossSum)
          overallCpLossCount += cpLossCount
          overallBrilliant += Number(row.brilliant)
          overallGreat += Number(row.great)
          overallBest += Number(row.best)
          overallBook += Number(row.book)
          overallMiss += Number(row.miss)
          overallExcellent += Number(row.excellent)
          overallGood += Number(row.good)
          overallInaccuracies += Number(row.inaccuracies)
          overallMistakes += Number(row.mistakes)
          overallBlunders += Number(row.blunders)
          overallClassifiedMoves += classifiedMoves

          return {
            timeControl: row.timeControl,
            totalGames: games,
            averageAccuracy:
              cpLossCount > 0 ? 100 - Number(cpLossSum) / cpLossCount : null,
            winRate: games > 0 ? wins / games : null,
            brilliantRate:
              classifiedMoves > 0 ? Number(row.brilliant) / classifiedMoves : 0,
            greatRate:
              classifiedMoves > 0 ? Number(row.great) / classifiedMoves : 0,
            bestRate:
              classifiedMoves > 0 ? Number(row.best) / classifiedMoves : 0,
            bookRate:
              classifiedMoves > 0 ? Number(row.book) / classifiedMoves : 0,
            missRate:
              classifiedMoves > 0 ? Number(row.miss) / classifiedMoves : 0,
            excellentRate:
              classifiedMoves > 0 ? Number(row.excellent) / classifiedMoves : 0,
            goodRate:
              classifiedMoves > 0 ? Number(row.good) / classifiedMoves : 0,
            inaccuracyRate:
              classifiedMoves > 0
                ? Number(row.inaccuracies) / classifiedMoves
                : 0,
            mistakeRate:
              classifiedMoves > 0 ? Number(row.mistakes) / classifiedMoves : 0,
            blunderRate:
              classifiedMoves > 0 ? Number(row.blunders) / classifiedMoves : 0,
          }
        })

        const trends = trendRows.map(row => ({
          date: row.periodKey,
          gamesPlayed: Number(row.games),
          accuracyScore:
            row.cpLossCount > 0
              ? 100 - Number(row.cpLossSum) / Number(row.cpLossCount)
              : 0,
          centipawnLoss:
            row.cpLossCount > 0
              ? Number(row.cpLossSum) / Number(row.cpLossCount)
              : 0,
          winRate:
            Number(row.games) > 0 ? Number(row.wins) / Number(row.games) : 0,
        }))

        return {
          userId: user.id,
          username: user.username,
          lastUpdated: user.updatedAt,
          summary: {
            totalGames,
            completedGames: overallGames,
            averageAccuracy:
              overallCpLossCount > 0
                ? 100 - overallCpLossSum / overallCpLossCount
                : null,
            averageCentipawnLoss:
              overallCpLossCount > 0
                ? overallCpLossSum / overallCpLossCount
                : null,
            brilliantRate:
              overallClassifiedMoves > 0
                ? overallBrilliant / overallClassifiedMoves
                : null,
            greatRate:
              overallClassifiedMoves > 0
                ? overallGreat / overallClassifiedMoves
                : null,
            bestRate:
              overallClassifiedMoves > 0
                ? overallBest / overallClassifiedMoves
                : null,
            bookRate:
              overallClassifiedMoves > 0
                ? overallBook / overallClassifiedMoves
                : null,
            missRate:
              overallClassifiedMoves > 0
                ? overallMiss / overallClassifiedMoves
                : null,
            excellentRate:
              overallClassifiedMoves > 0
                ? overallExcellent / overallClassifiedMoves
                : null,
            goodRate:
              overallClassifiedMoves > 0
                ? overallGood / overallClassifiedMoves
                : null,
            inaccuracyRate:
              overallClassifiedMoves > 0
                ? overallInaccuracies / overallClassifiedMoves
                : null,
            mistakeRate:
              overallClassifiedMoves > 0
                ? overallMistakes / overallClassifiedMoves
                : null,
            blunderRate:
              overallClassifiedMoves > 0
                ? overallBlunders / overallClassifiedMoves
                : null,
            winRate: overallGames > 0 ? overallWins / overallGames : null,
            trend,
          },
          statistics,
          trends,
          openings: [],
        }
      },
      CACHE_TTLS.summary
    )

    res.json(result)
  })
)

// ---------------------------------------------------------------------------
// GET /api/stats/:userId/trends
// ---------------------------------------------------------------------------
const VALID_PERIODS = ['week', 'month', 'year'] as const
type Period = (typeof VALID_PERIODS)[number]

router.get(
  '/:userId/trends',
  validateUuidParams('userId'),
  validate(trendsQuerySchema, 'query'),
  asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { userId } = req.params
    const { period, timeControl } = req.query as {
      period: Period
      timeControl?: string
    }

    const result = await cache.getOrSet(
      `stats:trends:${userId}:${period}:${timeControl ?? 'all'}`,
      async () => {
        const rows = await queryTrendsAggregate(
          prisma,
          userId,
          period,
          timeControl
        )
        return {
          userId,
          period,
          trends: rows.map(row => ({
            period: row.periodKey,
            games: Number(row.games),
            averageAccuracy:
              row.cpLossCount > 0
                ? 100 - Number(row.cpLossSum) / Number(row.cpLossCount)
                : null,
            winRate:
              Number(row.games) > 0
                ? Number(row.wins) / Number(row.games)
                : null,
          })),
        }
      },
      CACHE_TTLS.trends
    )
    res.json(result)
  })
)

// ---------------------------------------------------------------------------
// GET /api/stats/:userId/openings
// ---------------------------------------------------------------------------
router.get(
  '/:userId/openings',
  validateUuidParams('userId'),
  validate(openingsQuerySchema, 'query'),
  asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { userId } = req.params
    const {
      color: colorFilter,
      limit: limitParam,
      timeControl,
    } = req.query as any

    const result = await cache.getOrSet(
      `stats:openings:${userId}:${colorFilter ?? 'all'}:${timeControl ?? 'all'}:${limitParam}`,
      async () => {
        const rows = await queryOpeningsAggregate(
          prisma,
          userId,
          colorFilter,
          timeControl,
          limitParam
        )
        return {
          userId,
          openings: rows.map(row => ({
            opening: row.opening,
            games: Number(row.games),
            averageAccuracy:
              row.cpLossCount > 0
                ? 100 - Number(row.cpLossSum) / Number(row.cpLossCount)
                : null,
            winRate:
              Number(row.games) > 0
                ? Number(row.wins) / Number(row.games)
                : null,
            color: row.color,
          })),
        }
      },
      CACHE_TTLS.openings
    )
    res.json(result)
  })
)

// ---------------------------------------------------------------------------
// GET /api/stats/:userId/comparison
// ---------------------------------------------------------------------------
router.get(
  '/:userId/comparison',
  validateUuidParams('userId'),
  asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { userId } = req.params
    const result = await cache.getOrSet(
      `stats:comparison:${userId}`,
      async () => {
        const user = await prisma.user.findUnique({ where: { id: userId } })
        if (!user) throw createError('User not found', 404)
        const games = await prisma.game.findMany({
          where: { userId, status: AnalysisStatus.COMPLETED },
          include: { moves: { select: { centipawnLoss: true, color: true } } },
        })
        const comparisonGames: ComparisonGame[] = games.map(g => ({
          white: g.white,
          black: g.black,
          result: g.result as ComparisonGame['result'],
          timeControl: g.timeControl,
          moves: g.moves.map(m => ({
            centipawnLoss: m.centipawnLoss,
            color: m.color as 'WHITE' | 'BLACK',
          })),
        }))
        return {
          userId,
          username: user.username,
          ...calcComparisonMetrics(comparisonGames, user.username),
        }
      },
      CACHE_TTLS.comparison
    )
    res.json(result)
  })
)

export { router as statsRouter }
