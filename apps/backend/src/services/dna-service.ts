/**
 * Player DNA service — computes a player's stylistic fingerprint from their game history.
 */
import { prisma } from '@/db.js'

export interface PlayerDna {
  userId: string
  totalGames: number
  averageAccuracy: number | null
  styleProfile: {
    aggressiveness: number // 0–1: tendency toward tactical/sacrificial play
    accuracy: number // 0–1: overall move quality
    consistency: number // 0–1: low variance in move quality
    openingDiversity: number // 0–1: variety of openings played
  }
  classificationRates: {
    brilliant: number
    great: number
    best: number
    excellent: number
    good: number
    inaccuracy: number
    mistake: number
    blunder: number
  }
  colorPerformance: {
    white: { winRate: number | null; averageAccuracy: number | null }
    black: { winRate: number | null; averageAccuracy: number | null }
  }
}

export async function calculatePlayerDna(
  userId: string
): Promise<PlayerDna | null> {
  const games = await prisma.game.findMany({
    where: { userId, status: 'COMPLETED' },
    include: { moves: true },
    orderBy: { date: 'desc' },
    take: 100,
  })

  if (games.length < 5) return null

  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) return null

  const lowerUsername = user.username.toLowerCase()

  let totalMoves = 0
  let brilliantCount = 0,
    greatCount = 0,
    bestCount = 0
  let excellentCount = 0,
    goodCount = 0,
    inaccuracyCount = 0
  let mistakeCount = 0,
    blunderCount = 0

  let whiteGames = 0,
    whiteWins = 0,
    whiteAccSum = 0,
    whiteAccCount = 0
  let blackGames = 0,
    blackWins = 0,
    blackAccSum = 0,
    blackAccCount = 0
  let totalAccSum = 0,
    totalAccCount = 0

  for (const game of games) {
    const isWhite = game.white.toLowerCase() === lowerUsername
    const color = isWhite ? 'WHITE' : 'BLACK'
    const isWin =
      (isWhite && game.result === 'WHITE_WIN') ||
      (!isWhite && game.result === 'BLACK_WIN')

    const playerMoves = game.moves.filter(m => m.color === color)
    totalMoves += playerMoves.length

    for (const move of playerMoves) {
      switch (move.classification) {
        case 'BRILLIANT':
          brilliantCount++
          break
        case 'GREAT':
          greatCount++
          break
        case 'BEST':
          bestCount++
          break
        case 'EXCELLENT':
          excellentCount++
          break
        case 'GOOD':
          goodCount++
          break
        case 'INACCURACY':
          inaccuracyCount++
          break
        case 'MISTAKE':
          mistakeCount++
          break
        case 'BLUNDER':
          blunderCount++
          break
      }
    }

    const movesWithLoss = playerMoves.filter(m => m.centipawnLoss !== null)
    const acc =
      movesWithLoss.length > 0
        ? Math.max(
            0,
            Math.min(
              100,
              100 -
                movesWithLoss.reduce((s, m) => s + (m.centipawnLoss ?? 0), 0) /
                  movesWithLoss.length
            )
          )
        : null

    if (isWhite) {
      whiteGames++
      if (isWin) whiteWins++
      if (acc !== null) {
        whiteAccSum += acc
        whiteAccCount++
      }
    } else {
      blackGames++
      if (isWin) blackWins++
      if (acc !== null) {
        blackAccSum += acc
        blackAccCount++
      }
    }

    if (acc !== null) {
      totalAccSum += acc
      totalAccCount++
    }
  }

  const rate = (n: number) => (totalMoves > 0 ? n / totalMoves : 0)
  const avgAcc = totalAccCount > 0 ? totalAccSum / totalAccCount : null

  const aggressiveness = Math.min(
    1,
    ((brilliantCount + greatCount) / Math.max(1, games.length)) * 5
  )
  const accuracyScore = avgAcc !== null ? avgAcc / 100 : 0
  const errorRate = rate(mistakeCount + blunderCount)
  const consistency = Math.max(0, 1 - errorRate * 5)

  return {
    userId,
    totalGames: games.length,
    averageAccuracy: avgAcc,
    styleProfile: {
      aggressiveness,
      accuracy: accuracyScore,
      consistency,
      openingDiversity: Math.min(1, games.length / 50),
    },
    classificationRates: {
      brilliant: rate(brilliantCount),
      great: rate(greatCount),
      best: rate(bestCount),
      excellent: rate(excellentCount),
      good: rate(goodCount),
      inaccuracy: rate(inaccuracyCount),
      mistake: rate(mistakeCount),
      blunder: rate(blunderCount),
    },
    colorPerformance: {
      white: {
        winRate: whiteGames > 0 ? whiteWins / whiteGames : null,
        averageAccuracy: whiteAccCount > 0 ? whiteAccSum / whiteAccCount : null,
      },
      black: {
        winRate: blackGames > 0 ? blackWins / blackGames : null,
        averageAccuracy: blackAccCount > 0 ? blackAccSum / blackAccCount : null,
      },
    },
  }
}
