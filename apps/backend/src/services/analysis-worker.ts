import { Chess } from 'chess.js'
import {
  AnalysisStatus,
  PieceColor,
  MoveClassification,
} from '@prisma/client'
import { prisma } from '@/db.js'
import Redis from 'ioredis'
import { EventEmitter } from 'events'
import { logger } from '@/utils/logger.js'

export const analysisEvents = new EventEmitter()
import { config } from '@/config/index.js'
import {
  analysisQueue,
  JOB_TYPES,
  type AnalyzeGameJobData,
  type AnalyzeBatchJobData,
} from './queue.js'
import { pgnParser } from './pgn-parser.js'
import { stockfishEngine } from './stockfish-engine.js'
import { isBookMove } from './opening-book.js'
import {
  calculateExpectedPoints,
  calculateExpectedPointLoss,
  calculateAccuracyScore,
  classifyMove,
  calculateMaterial,
} from './chess-intelligence.js'
import {
  updatePlayerStatistics,
  invalidateUserStatsCache,
} from './stats-aggregator.js'

// No local prisma instance - use import

// Redis client for cache invalidation (lazyConnect so it doesn't block startup)
const redis = new Redis(config.redis.url, { lazyConnect: true })
redis.on('error', err => {
  logger.warn('Redis connection error in analysis worker', {
    error: err.message,
  })
})

/**
 * Process a single ANALYZE_GAME job.
 * 1. Parse PGN
 * 2. Get FEN positions for each move
 * 3. Evaluate positions with Stockfish
 * 4. Calculate centipawn loss & classify moves
 * 5. Persist MoveAnalysis records and update Game status
 */
async function processAnalyzeGame(data: AnalyzeGameJobData): Promise<void> {
  const { gameId, pgn, userId } = data

  logger.info('Starting game analysis', { gameId, userId })

  // Mark game as IN_PROGRESS
  await prisma.game.update({
    where: { id: gameId },
    data: { status: AnalysisStatus.IN_PROGRESS },
  })

  try {
    // Ensure engine is ready
    if (!stockfishEngine.isEngineReady()) {
      await stockfishEngine.initialize()
    }

    await stockfishEngine.sendNewGame()

    // Parse PGN
    const parsed = await pgnParser.instance.parsePgn(pgn)
    if (!parsed.isValid || parsed.moves.length === 0) {
      throw new Error(
        `Invalid PGN for game ${gameId}: ${parsed.errors.join(', ')}`
      )
    }

    // Replay moves to collect FEN positions before and after each move
    const chess = new Chess()
    const moveRecords: Array<{
      moveNumber: number
      color: PieceColor
      san: string
      fenBefore: string
      fenAfter: string
    }> = []

    for (let i = 0; i < parsed.moves.length; i++) {
      const move = parsed.moves[i]
      const fenBefore = chess.fen()
      const color = chess.turn() === 'w' ? PieceColor.WHITE : PieceColor.BLACK

      const result = chess.move(move.san)
      if (!result) {
        logger.warn('Could not replay move, stopping early', {
          gameId,
          moveIndex: i,
          san: move.san,
        })
        break
      }

      moveRecords.push({
        moveNumber: Math.floor(i / 2) + 1,
        color,
        san: move.san,
        fenBefore,
        fenAfter: chess.fen(),
      })
    }

    // Evaluate all positions (before + after each move)
    const moveAnalysisData: Array<{
      gameId: string
      moveNumber: number
      color: PieceColor
      move: string
      fen: string
      evaluationBefore: number
      evaluationAfter: number
      centipawnLoss: number
      classification: MoveClassification
      engineDepth: number
      analysisTime: number
    }> = []

    let previousMoveClassification: MoveClassification | null = null

    for (const record of moveRecords) {
      try {
        const colorStr = record.color === PieceColor.WHITE ? 'white' : 'black'
        const playerRating =
          record.color === PieceColor.WHITE
            ? parsed.headers['WhiteElo']
            : parsed.headers['BlackElo']
        const elo = playerRating ? parseInt(playerRating) : 1500

        // 0. Skip engine evaluation for book moves — just tag and continue
        if (isBookMove(record.fenBefore, record.fenAfter, record.moveNumber)) {
          moveAnalysisData.push({
            gameId,
            moveNumber: record.moveNumber,
            color: record.color,
            move: record.san,
            fen: record.fenAfter,
            evaluationBefore: 0,
            evaluationAfter: 0,
            centipawnLoss: 0,
            classification: MoveClassification.BOOK,
            engineDepth: 0,
            analysisTime: 0,
          } as any)
          previousMoveClassification = MoveClassification.BOOK
          continue
        }

        // 1. Evaluate before state with MultiPV to detect "Great" moves
        const evalBefore = await stockfishEngine.evaluatePosition(
          record.fenBefore,
          2
        )
        const evalAfter = await stockfishEngine.evaluatePosition(
          record.fenAfter
        )

        // 2. Calculate WDL Delta
        const deltaE = calculateExpectedPointLoss(
          evalBefore.evaluation.score,
          evalAfter.evaluation.score,
          colorStr
        )

        // 3. Detect Sacrifice
        const matBefore = calculateMaterial(record.fenBefore)
        const matAfter = calculateMaterial(record.fenAfter)
        // A sacrifice means the moving player's material relative to opponent decreased.
        // For white: higher is better. If matAfter < matBefore, white lost material.
        const materialDiff = matAfter - matBefore
        const isSacrifice =
          colorStr === 'white' ? materialDiff < -1 : materialDiff > 1

        // 4. Second best move delta (for Great moves)
        let secondBestDeltaE = 0
        if (evalBefore.topMoves && evalBefore.topMoves.length > 1) {
          const secondBestScore = evalBefore.topMoves[1].score
          secondBestDeltaE = calculateExpectedPointLoss(
            evalBefore.evaluation.score,
            secondBestScore,
            colorStr
          )
        }

        // 5. Convert UCI bestMove to SAN for isBest detection
        let isBest = false
        const bestMoveUci = evalBefore.evaluation.bestMove
        if (bestMoveUci && bestMoveUci !== '(none)') {
          try {
            const chessCheck = new Chess(record.fenBefore)
            const from = bestMoveUci.slice(0, 2)
            const to = bestMoveUci.slice(2, 4)
            const promotion =
              bestMoveUci.length === 5 ? bestMoveUci[4] : undefined
            const bestMoveSan = chessCheck.move({ from, to, promotion })?.san
            isBest = bestMoveSan === record.san
          } catch {
            isBest = false
          }
        }

        // 6. Outcome buckets (for Great / Brilliant detection)
        const cpBefore = evalBefore.evaluation.score
        const cpAfter = evalAfter.evaluation.score
        const outcomeBefore =
          colorStr === 'white'
            ? calculateExpectedPoints(cpBefore) > 0.75
              ? 'winning'
              : calculateExpectedPoints(cpBefore) < 0.25
                ? 'losing'
                : 'equal'
            : calculateExpectedPoints(cpBefore) < 0.25
              ? 'winning'
              : calculateExpectedPoints(cpBefore) > 0.75
                ? 'losing'
                : 'equal'
        const outcomeAfter =
          colorStr === 'white'
            ? calculateExpectedPoints(cpAfter) > 0.75
              ? 'winning'
              : calculateExpectedPoints(cpAfter) < 0.25
                ? 'losing'
                : 'equal'
            : calculateExpectedPoints(cpAfter) < 0.25
              ? 'winning'
              : calculateExpectedPoints(cpAfter) > 0.75
                ? 'losing'
                : 'equal'

        // 7. Was opponent's previous move an error? (for Miss detection)
        const opponentPreviousWasError =
          previousMoveClassification === MoveClassification.BLUNDER ||
          previousMoveClassification === MoveClassification.MISTAKE

        const classification = classifyMove(deltaE, {
          isBest,
          isBook: isBookMove(
            record.fenBefore,
            record.fenAfter,
            record.moveNumber
          ),
          isSacrifice,
          secondBestDeltaE,
          outcomeBefore: outcomeBefore as 'winning' | 'equal' | 'losing',
          outcomeAfter: outcomeAfter as 'winning' | 'equal' | 'losing',
          opponentPreviousWasError,
          elo,
        })

        moveAnalysisData.push({
          gameId,
          moveNumber: record.moveNumber,
          color: record.color,
          move: record.san,
          fen: record.fenAfter,
          evaluationBefore: evalBefore.evaluation.score,
          evaluationAfter: evalAfter.evaluation.score,
          centipawnLoss: deltaE * 100, // Scale back for DB field consistency if desired
          classification,
          engineDepth: evalAfter.evaluation.depth,
          analysisTime: evalBefore.analysisTime + evalAfter.analysisTime,
          deltaE, // New field for accuracy calc
        } as any)

        previousMoveClassification = classification
      } catch (err) {
        // Log and continue — don't crash the whole job on a single bad move
        logger.error('Failed to evaluate move, skipping', {
          gameId,
          moveNumber: record.moveNumber,
          san: record.san,
          error: (err as Error).message,
        })
      }
    }

    // Clear any existing move analysis records to prevent duplication on retry
    await prisma.moveAnalysis.deleteMany({
      where: { gameId },
    })

    // Persist move analysis records
    await prisma.moveAnalysis.createMany({
      data: moveAnalysisData.map(({ deltaE: _, ...rest }: any) => rest),
    })

    const accuracy = calculateAccuracyScore(
      moveAnalysisData.map(m => ({ deltaE: (m as any).deltaE }))
    )

    // Mark game as COMPLETED with final accuracy score
    await prisma.game.update({
      where: { id: gameId },
      data: {
        status: AnalysisStatus.COMPLETED,
        accuracy: accuracy,
      },
    })

    logger.info('Game analysis completed', {
      gameId,
      movesAnalyzed: moveAnalysisData.length,
      accuracy,
    })

    // Task 4: Invalidate cache and update stats with forceRefresh=true
    await updatePlayerStatistics(userId, prisma, true)
    await invalidateUserStatsCache(userId, redis)
  } catch (error) {
    // 8.2.3 – Graceful degradation: mark game as FAILED and log the error.
    // The circuit breaker will prevent further attempts until the engine recovers.
    logger.error('Game analysis failed', {
      gameId,
      error: (error as Error).message,
    })

    await prisma.game.update({
      where: { id: gameId },
      data: { status: AnalysisStatus.FAILED },
    })

    throw error
  }
}

/**
 * Register the ANALYZE_GAME processor on the analysis queue.
 * Call this once at application startup.
 */
export function startAnalysisWorker(): void {
  function broadcastProgress(message: object): void {
    analysisEvents.emit('progress', message)
  }

  analysisQueue.process(JOB_TYPES.ANALYZE_GAME, 3, async job => {
    await processAnalyzeGame(job.data as AnalyzeGameJobData)
    broadcastProgress({
      type: 'GAME_ANALYZED',
      gameId: (job.data as AnalyzeGameJobData).gameId,
      completed: 1,
      total: 1,
    })
  })

  analysisQueue.process(JOB_TYPES.ANALYZE_BATCH, 1, async job => {
    const { gameIds, userId } = job.data as AnalyzeBatchJobData
    const total = gameIds.length
    for (let i = 0; i < gameIds.length; i++) {
      const gameId = gameIds[i]
      // We need the PGN — fetch it from the DB
      const game = await prisma.game.findUnique({
        where: { id: gameId },
        select: { pgn: true },
      })
      if (!game?.pgn) {
        logger.warn('Skipping batch game — no PGN found', { gameId })
        continue
      }
      await processAnalyzeGame({ gameId, pgn: game.pgn, userId })
      broadcastProgress({
        type: 'GAME_ANALYZED',
        gameId,
        completed: i + 1,
        total,
      })
    }
  })

  logger.info('Analysis worker started, listening for jobs')
}

export { processAnalyzeGame }
