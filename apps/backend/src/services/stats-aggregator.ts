/**
 * Aggregation service for PlayerStatistics.
 * Handles batch statistical updates and cache invalidation.
 */

import {
  PrismaClient,
  AnalysisStatus,
} from '@prisma/client'
import type Redis from 'ioredis'
import { logger } from '@/utils/logger.js'
import { CacheService } from '@/services/cache-service.js'
import { querySummaryAggregate } from './query-optimizer.js'

// ---------------------------------------------------------------------------
// 5.2.2 / 5.3.3 — Cache invalidation
// ---------------------------------------------------------------------------

/**
 * Delete all known cache keys for a given userId.
 * Delegates to CacheService for consistent invalidation logic.
 */
export async function invalidateUserStatsCache(
  userId: string,
  redis: Redis
): Promise<void> {
  const cacheService = new CacheService(redis)
  await cacheService.invalidateUserStats(userId)
}

// ---------------------------------------------------------------------------
// 5.2.1 — Batch statistical update
// ---------------------------------------------------------------------------

/**
 * Recalculate and upsert PlayerStatistics for a given userId.
 * Groups completed games by timeControl and computes aggregated metrics.
 */
export async function updatePlayerStatistics(
  userId: string,
  prisma: PrismaClient,
  forceRefresh = false
): Promise<void> {
  try {
    const user = await prisma.user.findUnique({ where: { id: userId } })
    if (!user) {
      logger.warn('updatePlayerStatistics: user not found', { userId })
      return
    }

    if (forceRefresh) {
      logger.debug('Forcing statistics refresh', { userId })
    }

    const rows = await querySummaryAggregate(prisma, userId)

    // Upsert one PlayerStatistics record per timeControl
    const upserts = rows.map(row => {
      const timeControl = row.timeControl
      const totalGames = Number(row.totalGames)
      const wins = Number(row.wins)
      const cpLossSum = row.cpLossSum ?? 0
      const cpLossCount = Number(row.cpLossCount)
      const classifiedMoves = Number(row.classifiedMoves)

      const averageAccuracy =
        cpLossCount > 0 ? 100 - Number(cpLossSum) / cpLossCount : null
      const averageCentipawnLoss =
        cpLossCount > 0 ? Number(cpLossSum) / cpLossCount : null

      const brilliantRate =
        classifiedMoves > 0 ? Number(row.brilliant) / classifiedMoves : null
      const greatRate =
        classifiedMoves > 0 ? Number(row.great) / classifiedMoves : null
      const bestRate = classifiedMoves > 0 ? Number(row.best) / classifiedMoves : null
      const bookRate = classifiedMoves > 0 ? Number(row.book) / classifiedMoves : null
      const missRate = classifiedMoves > 0 ? Number(row.miss) / classifiedMoves : null
      const excellentRate =
        classifiedMoves > 0 ? Number(row.excellent) / classifiedMoves : null
      const goodRate = classifiedMoves > 0 ? Number(row.good) / classifiedMoves : null
      const inaccuracyRate =
        classifiedMoves > 0 ? Number(row.inaccuracies) / classifiedMoves : null
      const mistakeRate =
        classifiedMoves > 0 ? Number(row.mistakes) / classifiedMoves : null
      const blunderRate =
        classifiedMoves > 0 ? Number(row.blunders) / classifiedMoves : null

      const winRate = totalGames > 0 ? wins / totalGames : null

      return prisma.playerStatistics.upsert({
        where: { userId_timeControl: { userId, timeControl } },
        create: {
          userId,
          timeControl,
          totalGames,
          averageAccuracy,
          averageCentipawnLoss,
          brilliantRate,
          greatRate,
          bestRate,
          bookRate,
          missRate,
          excellentRate,
          goodRate,
          inaccuracyRate,
          mistakeRate,
          blunderRate,
          winRate,
        },
        update: {
          totalGames,
          averageAccuracy,
          averageCentipawnLoss,
          brilliantRate,
          greatRate,
          bestRate,
          bookRate,
          missRate,
          excellentRate,
          goodRate,
          inaccuracyRate,
          mistakeRate,
          blunderRate,
          winRate,
        },
      })
    })

    await Promise.all(upserts)

    logger.info('PlayerStatistics updated', {
      userId,
      timeControls: rows.length,
    })
  } catch (err) {
    logger.warn('Failed to update PlayerStatistics', {
      userId,
      error: (err as Error).message,
    })
  }
}
