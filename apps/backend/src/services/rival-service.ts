import { GameResult } from '@prisma/client'
import { prisma } from '@/db.js'

export interface OpeningMastery {
  name: string
  games: number
  winRate: number
  accuracy: number
}

export interface RivalProfile {
  username: string
  games: number
  userWins: number
  opponentWins: number
  draws: number
  winRate: number
}

/**
 * Extract opening names from PGN headers.
 * Example header: [Opening "Ruy Lopez: Marshall Attack"]
 */
export function extractOpening(pgn: string): string {
  const match = pgn.match(/\[Opening "([^"]+)"\]/)
  if (match) return match[1]
  
  // Fallback: ECO or just first few moves
  const ecoMatch = pgn.match(/\[ECO "([^"]+)"\]/)
  if (ecoMatch) return `ECO: ${ecoMatch[1]}`
  
  return 'Unknown Opening'
}

export async function getOpeningMastery(userId: string): Promise<OpeningMastery[]> {
  const games = await prisma.game.findMany({
    where: { userId, status: 'COMPLETED' },
    select: { pgn: true, result: true, white: true, accuracy: true },
    take: 100,
  })

  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) return []

  const statsMap = new Map<string, { games: number; wins: number; accuracySum: number }>()

  for (const game of games) {
    const opening = extractOpening(game.pgn)
    const stats = statsMap.get(opening) || { games: 0, wins: 0, accuracySum: 0 }
    
    const isWhite = game.white.toLowerCase() === user.username.toLowerCase()
    const isWin = isWhite ? game.result === GameResult.WHITE_WIN : game.result === GameResult.BLACK_WIN
    
    stats.games++
    if (isWin) stats.wins++
    if (game.accuracy) stats.accuracySum += game.accuracy
    
    statsMap.set(opening, stats)
  }

  return Array.from(statsMap.entries())
    .map(([name, s]) => ({
      name,
      games: s.games,
      winRate: Math.round((s.wins / s.games) * 100),
      accuracy: Math.round(s.accuracySum / s.games),
    }))
    .sort((a, b) => b.games - a.games)
    .slice(0, 10) // Top 10 openings
}

export async function getRivals(userId: string): Promise<RivalProfile[]> {
  const games = await prisma.game.findMany({
    where: { userId },
    select: { white: true, black: true, result: true },
    take: 200,
  })

  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) return []

  const rivalMap = new Map<string, { games: number; userWins: number; opponentWins: number; draws: number }>()

  for (const game of games) {
    const isWhite = game.white.toLowerCase() === user.username.toLowerCase()
    const opponent = isWhite ? game.black : game.white
    
    const stats = rivalMap.get(opponent) || { games: 0, userWins: 0, opponentWins: 0, draws: 0 }
    stats.games++
    
    if (game.result === GameResult.DRAW) {
      stats.draws++
    } else if (isWhite) {
      if (game.result === GameResult.WHITE_WIN) stats.userWins++
      else stats.opponentWins++
    } else {
      if (game.result === GameResult.BLACK_WIN) stats.userWins++
      else stats.opponentWins++
    }
    
    rivalMap.set(opponent, stats)
  }

  return Array.from(rivalMap.entries())
    .filter(([_, s]) => s.games >= 2) // Must have played at least twice
    .map(([username, s]) => ({
      username,
      games: s.games,
      userWins: s.userWins,
      opponentWins: s.opponentWins,
      draws: s.draws,
      winRate: Math.round((s.userWins / s.games) * 100),
    }))
    .sort((a, b) => b.games - a.games)
    .slice(0, 5) // Top 5 rivals
}
