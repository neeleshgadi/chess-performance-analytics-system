import { Router, Request, Response } from 'express'
import {
  AnalysisStatus,
  MoveClassification,
  PieceColor,
  Prisma,
  GameResult,
} from '@prisma/client'
import { prisma } from '@/db.js'
import { asyncHandler, createError } from '@/middleware/errorHandler.js'
import {
  validate,
  validateUuidParams,
  batchAnalyzeSchema,
  movesQuerySchema,
  analysisLimiter,
  analyzePgnSchema,
} from '@/middleware/validation.js'
import {
  analysisQueue,
  JOB_TYPES,
  AnalyzeGameJobData,
} from '@/services/queue.js'
import { pgnParser } from '../services/pgn-parser.js'
import { logger } from '@/utils/logger.js'

const router = Router()

// Constants removed for being unused (TS6133)

function computeAnalysisSummary(
  moves: {
    color: PieceColor | null
    centipawnLoss: number | null
    classification: MoveClassification | null
  }[]
) {
  const nonBook = moves.filter(
    m => m.classification !== MoveClassification.BOOK
  )

  function summarizeColor(color: PieceColor) {
    const colorMoves = nonBook.filter(
      m => m.color === color && m.centipawnLoss !== null
    )
    const totalMoves = colorMoves.length
    const totalCentipawnLoss = colorMoves.reduce(
      (sum, m) => sum + (m.centipawnLoss ?? 0),
      0
    )
    const accuracyScore =
      totalMoves > 0
        ? Math.max(0, Math.min(100, 100 - totalCentipawnLoss / totalMoves))
        : null

    const dist: Record<string, number> = {
      brilliant: 0,
      great: 0,
      best: 0,
      book: 0,
      miss: 0,
      excellent: 0,
      good: 0,
      inaccuracy: 0,
      mistake: 0,
      blunder: 0,
    }
    for (const m of moves.filter(m => m.color === color)) {
      if (!m.classification) continue
      const key = m.classification.toLowerCase()
      if (dist[key] !== undefined) dist[key]++
    }
    return {
      accuracyScore,
      totalMoves,
      totalCentipawnLoss,
      moveClassification: dist,
    }
  }

  const white = summarizeColor(PieceColor.WHITE)
  const black = summarizeColor(PieceColor.BLACK)

  // Combined (all non-book moves)
  const allMoves = nonBook.filter(m => m.centipawnLoss !== null)
  const totalCombined = allMoves.length
  const totalLoss = allMoves.reduce((sum, m) => sum + (m.centipawnLoss ?? 0), 0)
  const accuracyScore =
    totalCombined > 0
      ? Math.max(0, Math.min(100, 100 - totalLoss / totalCombined))
      : null

  const moveClassification: Record<string, number> = {
    brilliant: 0,
    great: 0,
    best: 0,
    book: 0,
    miss: 0,
    excellent: 0,
    good: 0,
    inaccuracy: 0,
    mistake: 0,
    blunder: 0,
  }
  for (const m of moves) {
    if (!m.classification) continue
    const key = m.classification.toLowerCase()
    if (moveClassification[key] !== undefined) moveClassification[key]++
  }

  return {
    accuracyScore,
    totalMoves: totalCombined,
    totalCentipawnLoss: totalLoss,
    moveClassification,
    white,
    black,
  }
}

// POST /api/games/analyze-pgn
router.post(
  '/analyze-pgn',
  analysisLimiter,
  validate(analyzePgnSchema, 'body'),
  asyncHandler(async (req: Request, res: Response) => {
    const { pgn } = req.body as { pgn: string }

    let parsedResult
    try {
      parsedResult = await pgnParser.instance.parsePgn(pgn)
    } catch (error) {
      throw createError(`Invalid PGN: ${(error as Error).message}`, 400)
    }

    if (parsedResult.errors.length > 0 && parsedResult.moves.length === 0) {
      throw createError(
        `Invalid PGN structure: ${parsedResult.errors.join('; ')}`,
        400
      )
    }

    // Ensure manual analyser user exists
    const manualUser = await prisma.user.upsert({
      where: { username: 'manual_analysis' },
      update: {},
      create: { username: 'manual_analysis' },
    })

    const headers = parsedResult.headers
    const white = (headers.White as string) || 'White'
    const black = (headers.Black as string) || 'Black'
    const resultHeader = (headers.Result as string) || '*'

    // Convert '1-0', '0-1', '1/2-1/2' to GameResult enum
    const mapResult = (res: string): GameResult => {
      if (res === '1-0') return GameResult.WHITE_WIN
      if (res === '0-1') return GameResult.BLACK_WIN
      return GameResult.DRAW
    }

    const gameResult = mapResult(resultHeader)
    const whiteRating = parseInt((headers.WhiteElo as string) || '0') || null
    const blackRating = parseInt((headers.BlackElo as string) || '0') || null

    // Date parsing: PGN format is usually YYYY.MM.DD
    let gameDate = new Date()
    if (headers.Date && headers.Date !== '????.??.??') {
      const dateStr = (headers.Date as string).replace(/\./g, '-')
      const parsedDate = new Date(dateStr)
      if (!isNaN(parsedDate.getTime())) {
        gameDate = parsedDate
      }
    }

    const game = await prisma.game.create({
      data: {
        chesscomId: `manual-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
        userId: manualUser.id,
        white,
        black,
        whiteRating,
        blackRating,
        result: gameResult,
        timeControl: (headers.TimeControl as string) || 'unknown',
        date: gameDate,
        pgn,
        status: AnalysisStatus.PENDING,
      },
    })

    const jobData: AnalyzeGameJobData = {
      gameId: game.id,
      pgn: game.pgn,
      userId: manualUser.id,
    }
    await analysisQueue.add(JOB_TYPES.ANALYZE_GAME, jobData)

    logger.info('Manual PGN analysis queued', { gameId: game.id })

    res.status(202).json({
      gameId: game.id,
      message: 'PGN analysis initiated',
    })
  })
)

// POST /api/games/batch-analyze — must be before /:gameId to avoid route conflict
router.post(
  '/batch-analyze',
  analysisLimiter,
  validate(batchAnalyzeSchema, 'body'),
  asyncHandler(async (req: Request, res: Response) => {
    const { gameIds } = req.body as { gameIds: string[] }
    // gameIds already validated as non-empty UUID array (max 50) by middleware

    const games = await prisma.game.findMany({
      where: { id: { in: gameIds } },
      select: { id: true, pgn: true, userId: true, status: true },
    })

    const foundIds = new Set(games.map(g => g.id))
    const skippedNotFound = gameIds.filter(id => !foundIds.has(id)).length

    const queuedIds: string[] = []
    let skipped = skippedNotFound

    for (const game of games) {
      if (
        game.status === AnalysisStatus.COMPLETED ||
        game.status === AnalysisStatus.IN_PROGRESS
      ) {
        skipped++
        continue
      }

      const jobData: AnalyzeGameJobData = {
        gameId: game.id,
        pgn: game.pgn,
        userId: game.userId,
      }
      await analysisQueue.add(JOB_TYPES.ANALYZE_GAME, jobData)
      queuedIds.push(game.id)
    }

    logger.info('Batch analysis queued', { queued: queuedIds.length, skipped })

    res.status(202).json({
      queued: queuedIds.length,
      skipped,
      gameIds: queuedIds,
    })
  })
)

// GET /api/games/:gameId — retrieve game analysis
router.get(
  '/:gameId',
  validateUuidParams('gameId'),
  asyncHandler(async (req: Request, res: Response) => {
    const { gameId } = req.params
    const includeMoveSummary = req.query.includeMoveSummary !== 'false'

    const game = await prisma.game.findUnique({
      where: { id: gameId },
      include: includeMoveSummary
        ? { moves: { orderBy: { moveNumber: 'asc' } } }
        : undefined,
    })

    if (!game) {
      throw createError(`Game with id "${gameId}" not found`, 404)
    }

    const headers = pgnParser.instance.extractHeaders(game.pgn)

    const analysis = includeMoveSummary
      ? computeAnalysisSummary((game as any).moves ?? [])
      : null

    res.json({
      gameId: game.id,
      metadata: {
        white: game.white,
        black: game.black,
        whiteRating: game.whiteRating,
        blackRating: game.blackRating,
        result: game.result,
        timeControl: game.timeControl,
        date: game.date,
        status: game.status,
        opening: headers.Opening || headers.Variant || (headers.ECOUrl ? headers.ECOUrl.split('/').pop()?.replace(/-/g, ' ') : null),
        eco: headers.ECO || null,
      },
      ...(analysis !== null && { analysis }),
    })
  })
)

// GET /api/games/:gameId/moves — move-by-move analysis with pagination
router.get(
  '/:gameId/moves',
  validateUuidParams('gameId'),
  validate(movesQuerySchema, 'query'),
  asyncHandler(async (req: Request, res: Response) => {
    const { gameId } = req.params

    const game = await prisma.game.findUnique({
      where: { id: gameId },
      select: { id: true },
    })
    if (!game) {
      throw createError(`Game with id "${gameId}" not found`, 404)
    }

    const {
      page,
      limit,
      color: colorFilter,
      classification: classificationFilter,
    } = req.query as any

    const where: Prisma.MoveAnalysisWhereInput = { gameId }
    if (colorFilter) where.color = colorFilter as PieceColor
    if (classificationFilter)
      where.classification = classificationFilter as MoveClassification

    const skip = (page - 1) * limit

    const [moves, total] = await Promise.all([
      prisma.moveAnalysis.findMany({
        where,
        orderBy: { moveNumber: 'asc' },
        skip,
        take: limit,
      }),
      prisma.moveAnalysis.count({ where }),
    ])

    res.json({
      moves,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  })
)

export { router as gamesRouter }
