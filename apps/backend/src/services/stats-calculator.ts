/**
 * Pure statistical calculation utilities for chess performance analytics.
 * No database dependencies — all functions operate on plain data.
 */

export interface MoveDistribution {
  excellent: number
  good: number
  inaccuracy: number
  mistake: number
  blunder: number
  total: number
  excellentPct: number
  goodPct: number
  inaccuracyPct: number
  mistakePct: number
  blunderPct: number
}

export interface ColorMetrics {
  games: number
  averageAccuracy: number | null
  winRate: number | null
}

export interface TimeControlMetrics {
  timeControl: string
  games: number
  averageAccuracy: number | null
  winRate: number | null
}

export interface ComparisonMetrics {
  byColor: {
    white: ColorMetrics
    black: ColorMetrics
  }
  byTimeControl: TimeControlMetrics[]
}

export type Period = 'year' | 'month' | 'week'

// ---------------------------------------------------------------------------
// Accuracy score
// ---------------------------------------------------------------------------

export function calcAccuracy(
  moves: Array<{ centipawnLoss: number | null }>
): number | null {
  const withLoss = moves.filter(m => m.centipawnLoss !== null)
  if (withLoss.length === 0) return null
  const total = withLoss.reduce((sum, m) => sum + (m.centipawnLoss ?? 0), 0)
  return Math.max(0, Math.min(100, 100 - total / withLoss.length))
}

// ---------------------------------------------------------------------------
// Move distribution percentages
// ---------------------------------------------------------------------------

export function calcMoveDistribution(
  moves: Array<{ classification: string | null }>
): MoveDistribution {
  let excellent = 0,
    good = 0,
    inaccuracy = 0,
    mistake = 0,
    blunder = 0

  for (const m of moves) {
    switch (m.classification) {
      case 'EXCELLENT':
        excellent++
        break
      case 'GOOD':
        good++
        break
      case 'INACCURACY':
        inaccuracy++
        break
      case 'MISTAKE':
        mistake++
        break
      case 'BLUNDER':
        blunder++
        break
    }
  }

  const total = excellent + good + inaccuracy + mistake + blunder
  const pct = (count: number) =>
    total === 0 ? 0 : Math.round((count / total) * 100 * 100) / 100

  return {
    excellent,
    good,
    inaccuracy,
    mistake,
    blunder,
    total,
    excellentPct: pct(excellent),
    goodPct: pct(good),
    inaccuracyPct: pct(inaccuracy),
    mistakePct: pct(mistake),
    blunderPct: pct(blunder),
  }
}

// ---------------------------------------------------------------------------
// Performance trends period key
// ---------------------------------------------------------------------------

export function getPeriodKey(date: Date, period: Period): string {
  const y = date.getUTCFullYear()
  if (period === 'year') return `${y}`
  if (period === 'month') {
    const m = String(date.getUTCMonth() + 1).padStart(2, '0')
    return `${y}-${m}`
  }
  // ISO week
  const d = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
  )
  const dayNum = d.getUTCDay() || 7
  d.setUTCDate(d.getUTCDate() + 4 - dayNum)
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1))
  const weekNo = Math.ceil(
    ((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7
  )
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`
}

// ---------------------------------------------------------------------------
// Comparison metrics
// ---------------------------------------------------------------------------

export function calcComparisonMetrics(
  games: Array<{
    white: string
    result: string
    timeControl: string
    moves: Array<{ color: string; centipawnLoss: number | null }>
  }>,
  username: string
): ComparisonMetrics {
  const lowerUsername = username.toLowerCase()

  const colorBuckets = {
    white: { games: 0, accuracySum: 0, accuracyCount: 0, wins: 0 },
    black: { games: 0, accuracySum: 0, accuracyCount: 0, wins: 0 },
  }
  const tcMap = new Map<
    string,
    { games: number; accuracySum: number; accuracyCount: number; wins: number }
  >()

  for (const game of games) {
    const isWhite = game.white.toLowerCase() === lowerUsername
    const color = isWhite ? 'white' : 'black'
    const pieceColor = isWhite ? 'WHITE' : 'BLACK'
    const isWin =
      (isWhite && game.result === 'WHITE_WIN') ||
      (!isWhite && game.result === 'BLACK_WIN')
    const playerMoves = game.moves.filter(m => m.color === pieceColor)
    const accuracy = calcAccuracy(playerMoves)

    const cb = colorBuckets[color]
    cb.games++
    if (isWin) cb.wins++
    if (accuracy !== null) {
      cb.accuracySum += accuracy
      cb.accuracyCount++
    }

    const tc = game.timeControl
    if (!tcMap.has(tc))
      tcMap.set(tc, { games: 0, accuracySum: 0, accuracyCount: 0, wins: 0 })
    const tb = tcMap.get(tc)!
    tb.games++
    if (isWin) tb.wins++
    if (accuracy !== null) {
      tb.accuracySum += accuracy
      tb.accuracyCount++
    }
  }

  const toColorMetrics = (b: typeof colorBuckets.white): ColorMetrics => ({
    games: b.games,
    averageAccuracy:
      b.accuracyCount > 0 ? b.accuracySum / b.accuracyCount : null,
    winRate: b.games > 0 ? b.wins / b.games : null,
  })

  return {
    byColor: {
      white: toColorMetrics(colorBuckets.white),
      black: toColorMetrics(colorBuckets.black),
    },
    byTimeControl: Array.from(tcMap.entries()).map(([tc, b]) => ({
      timeControl: tc,
      games: b.games,
      averageAccuracy:
        b.accuracyCount > 0 ? b.accuracySum / b.accuracyCount : null,
      winRate: b.games > 0 ? b.wins / b.games : null,
    })),
  }
}
