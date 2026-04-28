import { Router, Request, Response } from 'express'
import { z } from 'zod'
import {
  AnalysisStatus,
  GameResult,
  Prisma,
} from '@prisma/client'
import { prisma } from '@/db.js'
import { asyncHandler, createError } from '@/middleware/errorHandler.js'
import {
  validate,
  validateUuidParams,
  analyzeRequestSchema,
  gamesQuerySchema,
  isoDateSchema,
  usernameSchema,
  analysisLimiter,
  previewLimiter,
} from '@/middleware/validation.js'
import {
  chesscomApi,
  ChesscomRateLimitError,
  ChesscomApiError,
} from '@/services/chesscom-api.js'
import {
  analysisQueue,
  JOB_TYPES,
  AnalyzeGameJobData,
} from '@/services/queue.js'
import { logger } from '@/utils/logger.js'
import { auditLog } from '@/utils/audit-trail.js'
import { calculatePlayerDna } from '@/services/chess-intelligence.js'
import { getRivals, getOpeningMastery } from '@/services/rival-service.js'

const router = Router()

function mapGameResult(
  white: { result: string },
  black: { result: string }
): GameResult {
  if (white.result === 'win') return GameResult.WHITE_WIN
  if (black.result === 'win') return GameResult.BLACK_WIN
  return GameResult.DRAW
}

// POST /api/users/analyze
router.post(
  '/analyze',
  analysisLimiter,
  validate(analyzeRequestSchema, 'body'),
  asyncHandler(async (req: Request, res: Response) => {
    // Body is already validated and typed by the middleware
    const { username, timeControls, dateRange, maxGames, autoAnalyze } = req.body as {
      username: string
      timeControls?: string[]
      dateRange?: { start?: string; end?: string }
      maxGames?: number
      autoAnalyze?: boolean
    }

    // username is already trimmed + validated by Zod schema
    const validatedUsername = username

    // Validate username exists on Chess.com
    let usernameExists: boolean
    try {
      usernameExists =
        await chesscomApi.instance.validateUsername(validatedUsername)
    } catch (error) {
      if (error instanceof ChesscomRateLimitError) {
        throw createError(
          'Chess.com API rate limit exceeded. Please try again later.',
          429
        )
      }
      throw createError('Failed to validate username with Chess.com', 502)
    }

    if (!usernameExists) {
      throw createError(
        `Username "${validatedUsername}" not found on Chess.com`,
        404
      )
    }

    // Upsert user in DB
    const user = await prisma.user.upsert({
      where: { username: validatedUsername.toLowerCase() },
      update: { updatedAt: new Date() },
      create: { username: validatedUsername.toLowerCase() },
    })

    // Build options for fetching games
    const fetchOptions: Parameters<
      typeof chesscomApi.instance.getPlayerGames
    >[1] = {
      limit:
        maxGames && typeof maxGames === 'number' ? Math.min(maxGames, 500) : 50,
      offset: 0,
    }

    if (dateRange?.start) {
      fetchOptions.startDate = new Date(dateRange.start)
    }
    if (dateRange?.end) {
      fetchOptions.endDate = new Date(dateRange.end)
    }

    // Fetch games from Chess.com
    let gamesData: Awaited<
      ReturnType<typeof chesscomApi.instance.getPlayerGames>
    >
    try {
      gamesData = await chesscomApi.instance.getPlayerGames(
        validatedUsername,
        fetchOptions
      )
    } catch (error) {
      if (error instanceof ChesscomRateLimitError) {
        throw createError(
          'Chess.com API rate limit exceeded. Please try again later.',
          429
        )
      }
      logger.error('Failed to fetch games from Chess.com', {
        error,
        username: validatedUsername,
      })
      throw createError('Failed to fetch games from Chess.com', 502)
    }

    let games = gamesData.games

    // Filter by time controls if specified
    if (Array.isArray(timeControls) && timeControls.length > 0) {
      games = (games as any[]).filter(g => timeControls.includes(g.time_class))
    }

    // Background processing loop
    ;(async () => {
      let gamesQueued = 0
      for (const rawGame of games) {
        const game = rawGame as any
        try {
          const gameResult = mapGameResult(game.white, game.black)
          const gameDate = new Date(game.end_time * 1000)

          const upserted = await prisma.game.upsert({
            where: { chesscomId: game.uuid },
            update: {},
            create: {
              chesscomId: game.uuid,
              userId: user.id,
              white: game.white.username,
              black: game.black.username,
              whiteRating: game.white.rating,
              blackRating: game.black.rating,
              result: gameResult,
              timeControl: game.time_control,
              date: gameDate,
              pgn: game.pgn,
              status: AnalysisStatus.PENDING,
            },
          })

          // Queue only PENDING games for analysis if autoAnalyze is enabled
          if (autoAnalyze && upserted.status === AnalysisStatus.PENDING) {
            const jobData: AnalyzeGameJobData = {
              gameId: upserted.id,
              pgn: upserted.pgn,
              userId: user.id,
            }
            await analysisQueue.add(JOB_TYPES.ANALYZE_GAME, jobData)
            gamesQueued++
          }
        } catch (error) {
          logger.warn('Failed to upsert game in background sync', {
            gameUuid: game.uuid,
            error,
          })
        }
      }
      logger.info('Background sync and queueing completed', {
        userId: user.id,
        gamesQueued,
      })
    })().catch(err => {
      logger.error('Critical failure in background sync', {
        userId: user.id,
        error: err.message,
      })
    })

    res.status(202).json({
      userId: user.id,
      username: user.username,
      totalFetched: games.length,
      message: 'Sync started',
    })
  })
)

// GET /api/users/profile/:username
// Public profile fetch for preview/card - no DB sync
router.get(
  '/profile/:username',
  previewLimiter,
  validate(z.object({ username: usernameSchema }), 'params'),
  asyncHandler(async (req: Request, res: Response) => {
    const { username } = req.params as { username: string }

    try {
      const data = await chesscomApi.instance.getPlayerInfo(username)

      // OPTIMIZATION: Select only required fields to reduce payload size
      const optimizedData = {
        profile: {
          username: data.profile.username,
          avatar: data.profile.avatar,
          title: data.profile.title,
          followers: data.profile.followers,
          location: data.profile.location,
          joined: data.profile.joined,
          status: data.profile.status,
        },
        normalizedStats: {
          bullet: data.normalizedStats.bullet
            ? { last: data.normalizedStats.bullet.last }
            : null,
          blitz: data.normalizedStats.blitz
            ? { last: data.normalizedStats.blitz.last }
            : null,
          rapid: data.normalizedStats.rapid
            ? { last: data.normalizedStats.rapid.last }
            : null,
        },
      }

      res.json(optimizedData)
    } catch (error) {
      if (error instanceof ChesscomApiError && error.statusCode === 404) {
        throw createError(`Player "${username}" not found on Chess.com`, 404)
      }
      throw error
    }
  })
)

// GET /api/users/:userId/status
router.get(
  '/:userId/status',
  validateUuidParams('userId'),
  asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req.params

    const user = await prisma.user.findUnique({ where: { id: userId } })
    if (!user) {
      throw createError(`User with id "${userId}" not found`, 404)
    }

    // Count games by status
    const statusCounts = await prisma.game.groupBy({
      by: ['status'],
      where: { userId },
      _count: { status: true },
    })

    const counts = {
      pending: 0,
      inProgress: 0,
      completed: 0,
      failed: 0,
    }

    for (const row of statusCounts) {
      switch (row.status) {
        case AnalysisStatus.PENDING:
          counts.pending = row._count.status
          break
        case AnalysisStatus.IN_PROGRESS:
          counts.inProgress = row._count.status
          break
        case AnalysisStatus.COMPLETED:
          counts.completed = row._count.status
          break
        case AnalysisStatus.FAILED:
          counts.failed = row._count.status
          break
      }
    }

    // Get Bull job counts
    const queueCounts = await analysisQueue.getJobCounts()

    const total =
      counts.pending + counts.inProgress + counts.completed + counts.failed

    res.json({
      userId: user.id,
      username: user.username,
      status: {
        pending: counts.pending,
        inProgress: counts.inProgress,
        completed: counts.completed,
        failed: counts.failed,
        total,
        queue: queueCounts,
      },
    })
  })
)

// GET /api/users/:userId/games
router.get(
  '/:userId/games',
  validateUuidParams('userId'),
  validate(gamesQuerySchema, 'query'),
  asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req.params

    const user = await prisma.user.findUnique({ where: { id: userId } })
    if (!user) {
      throw createError(`User with id "${userId}" not found`, 404)
    }

    // Audit trail — sensitive operation: user game data accessed
    auditLog('GAME_DATA_ACCESSED', {
      userId: user.id,
      username: user.username,
      correlationId: (req as any).correlationId,
    })

    // Query params already validated and coerced by middleware
    const {
      page,
      limit,
      status: statusFilter,
      timeControl: timeControlFilter,
    } = req.query as any

    const where: Prisma.GameWhereInput = { userId }
    if (statusFilter) where.status = statusFilter as AnalysisStatus
    if (timeControlFilter) where.timeControl = timeControlFilter

    const skip = (page - 1) * limit

    const [games, total] = await Promise.all([
      prisma.game.findMany({
        where,
        orderBy: { date: 'desc' },
        skip,
        take: limit,
        select: {
          id: true,
          chesscomId: true,
          white: true,
          black: true,
          whiteRating: true,
          blackRating: true,
          result: true,
          timeControl: true,
          date: true,
          status: true,
        },
      }),
      prisma.game.count({ where }),
    ])

    const totalPages = Math.ceil(total / limit)

    res.json({
      games,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    })
  })
)

// GET /api/users/:userId/dna
router.get(
  '/:userId/dna',
  validateUuidParams('userId'),
  asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req.params
    const dna = await calculatePlayerDna(userId)
    if (!dna) throw createError('Not enough data to calculate DNA', 404)
    res.json(dna)
  })
)

// GET /api/users/:userId/rivals
router.get(
  '/:userId/rivals',
  validateUuidParams('userId'),
  asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req.params
    const rivals = await getRivals(userId)
    res.json(rivals)
  })
)

// GET /api/users/:userId/openings
router.get(
  '/:userId/openings',
  validateUuidParams('userId'),
  asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req.params
    const openings = await getOpeningMastery(userId)
    res.json(openings)
  })
)

export { router as usersRouter }
