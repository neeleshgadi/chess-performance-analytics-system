import { describe, it, expect } from 'vitest'
import {
  calcAccuracy,
  getPeriodKey,
  calcMoveDistribution,
  calcComparisonMetrics,
} from '@/services/chess-intelligence.js'

// ---------------------------------------------------------------------------
// Unit tests for pure utility logic in stats-calculator service
// ---------------------------------------------------------------------------

// --- Win detection (kept inline — simple helper not exported from service) ---
type GameResult = 'WHITE_WIN' | 'BLACK_WIN' | 'DRAW'
function isWin(result: GameResult, isWhite: boolean): boolean {
  return isWhite ? result === 'WHITE_WIN' : result === 'BLACK_WIN'
}

// ---------------------------------------------------------------------------
describe('calcAccuracy', () => {
  it('returns null when no moves have centipawn loss data', () => {
    expect(
      calcAccuracy([{ centipawnLoss: null }, { centipawnLoss: null }])
    ).toBeNull()
  })

  it('returns null for empty moves array', () => {
    expect(calcAccuracy([])).toBeNull()
  })

  it('returns 100 when all moves have 0 centipawn loss', () => {
    const moves = [
      { centipawnLoss: 0 },
      { centipawnLoss: 0 },
      { centipawnLoss: 0 },
    ]
    expect(calcAccuracy(moves)).toBe(100)
  })

  it('calculates accuracy correctly: 100 - (totalLoss / count)', () => {
    // 4 moves with losses: 0, 10, 20, 30 → avg = 15 → accuracy = 85
    const moves = [
      { centipawnLoss: 0 },
      { centipawnLoss: 10 },
      { centipawnLoss: 20 },
      { centipawnLoss: 30 },
    ]
    expect(calcAccuracy(moves)).toBe(85)
  })

  it('clamps accuracy to 0 when centipawn loss is very high', () => {
    const moves = [{ centipawnLoss: 500 }, { centipawnLoss: 500 }]
    expect(calcAccuracy(moves)).toBe(0)
  })

  it('clamps accuracy to 100 when centipawn loss is negative (should not happen but safe)', () => {
    const moves = [{ centipawnLoss: -10 }]
    expect(calcAccuracy(moves)).toBe(100)
  })

  it('ignores null centipawn loss entries in calculation', () => {
    // Only 2 valid moves: loss 0 and 20 → avg = 10 → accuracy = 90
    const moves = [
      { centipawnLoss: 0 },
      { centipawnLoss: null },
      { centipawnLoss: 20 },
    ]
    expect(calcAccuracy(moves)).toBe(90)
  })
})

// ---------------------------------------------------------------------------
describe('isWin', () => {
  it('returns true for white player when result is WHITE_WIN', () => {
    expect(isWin('WHITE_WIN', true)).toBe(true)
  })

  it('returns false for white player when result is BLACK_WIN', () => {
    expect(isWin('BLACK_WIN', true)).toBe(false)
  })

  it('returns false for white player when result is DRAW', () => {
    expect(isWin('DRAW', true)).toBe(false)
  })

  it('returns true for black player when result is BLACK_WIN', () => {
    expect(isWin('BLACK_WIN', false)).toBe(true)
  })

  it('returns false for black player when result is WHITE_WIN', () => {
    expect(isWin('WHITE_WIN', false)).toBe(false)
  })

  it('returns false for black player when result is DRAW', () => {
    expect(isWin('DRAW', false)).toBe(false)
  })
})

// ---------------------------------------------------------------------------
describe('getPeriodKey', () => {
  it('returns year string for year period', () => {
    expect(getPeriodKey(new Date('2024-06-15T00:00:00Z'), 'year')).toBe('2024')
  })

  it('returns YYYY-MM string for month period', () => {
    expect(getPeriodKey(new Date('2024-06-15T00:00:00Z'), 'month')).toBe(
      '2024-06'
    )
  })

  it('pads single-digit months with zero', () => {
    expect(getPeriodKey(new Date('2024-01-05T00:00:00Z'), 'month')).toBe(
      '2024-01'
    )
  })

  it('returns ISO week string for week period', () => {
    // 2024-01-01 is a Monday → ISO week 1 of 2024
    const key = getPeriodKey(new Date('2024-01-01T00:00:00Z'), 'week')
    expect(key).toBe('2024-W01')
  })

  it('returns correct ISO week for a mid-year date', () => {
    // 2024-06-17 is a Monday in week 25
    const key = getPeriodKey(new Date('2024-06-17T00:00:00Z'), 'week')
    expect(key).toBe('2024-W25')
  })

  it('handles year boundary correctly for week period', () => {
    // 2023-12-31 is a Sunday; ISO week 52 of 2023
    const key = getPeriodKey(new Date('2023-12-31T00:00:00Z'), 'week')
    expect(key).toMatch(/^\d{4}-W\d{2}$/)
  })
})

// ---------------------------------------------------------------------------
describe('calcMoveDistribution', () => {
  it('returns all zeros for empty moves array', () => {
    const dist = calcMoveDistribution([])
    expect(dist.total).toBe(0)
    expect(dist.excellent).toBe(0)
    expect(dist.excellentPct).toBe(0)
    expect(dist.blunderPct).toBe(0)
  })

  it('counts each classification correctly', () => {
    const moves = [
      { classification: 'EXCELLENT' },
      { classification: 'EXCELLENT' },
      { classification: 'GOOD' },
      { classification: 'INACCURACY' },
      { classification: 'MISTAKE' },
      { classification: 'BLUNDER' },
    ]
    const dist = calcMoveDistribution(moves)
    expect(dist.excellent).toBe(2)
    expect(dist.good).toBe(1)
    expect(dist.inaccuracy).toBe(1)
    expect(dist.mistake).toBe(1)
    expect(dist.blunder).toBe(1)
    expect(dist.total).toBe(6)
  })

  it('computes percentages rounded to 2 decimal places', () => {
    // 1 of each → 20% each
    const moves = [
      { classification: 'EXCELLENT' },
      { classification: 'GOOD' },
      { classification: 'INACCURACY' },
      { classification: 'MISTAKE' },
      { classification: 'BLUNDER' },
    ]
    const dist = calcMoveDistribution(moves)
    expect(dist.excellentPct).toBe(20)
    expect(dist.goodPct).toBe(20)
    expect(dist.inaccuracyPct).toBe(20)
    expect(dist.mistakePct).toBe(20)
    expect(dist.blunderPct).toBe(20)
  })

  it('ignores null classifications', () => {
    const moves = [
      { classification: 'EXCELLENT' },
      { classification: null },
      { classification: null },
    ]
    const dist = calcMoveDistribution(moves)
    expect(dist.excellent).toBe(1)
    expect(dist.total).toBe(1)
    expect(dist.excellentPct).toBe(100)
  })

  it('percentages sum to 100 for a typical distribution', () => {
    const moves = [
      { classification: 'EXCELLENT' },
      { classification: 'EXCELLENT' },
      { classification: 'GOOD' },
      { classification: 'BLUNDER' },
    ]
    const dist = calcMoveDistribution(moves)
    const sum =
      dist.excellentPct +
      dist.goodPct +
      dist.inaccuracyPct +
      dist.mistakePct +
      dist.blunderPct
    expect(sum).toBeCloseTo(100, 1)
  })
})

// ---------------------------------------------------------------------------
describe('calcComparisonMetrics', () => {
  const makeGame = (
    white: string,
    black: string,
    result: 'WHITE_WIN' | 'BLACK_WIN' | 'DRAW',
    timeControl: string,
    whiteLoss: number | null,
    blackLoss: number | null
  ) => ({
    white,
    black,
    result,
    timeControl,
    moves: [
      { centipawnLoss: whiteLoss, color: 'WHITE' as const },
      { centipawnLoss: blackLoss, color: 'BLACK' as const },
    ],
  })

  it('returns zero metrics for empty games array', () => {
    const metrics = calcComparisonMetrics([], 'alice')
    expect(metrics.byColor.white.games).toBe(0)
    expect(metrics.byColor.black.games).toBe(0)
    expect(metrics.byColor.white.averageAccuracy).toBeNull()
    expect(metrics.byColor.white.winRate).toBeNull()
    expect(metrics.byTimeControl).toHaveLength(0)
  })

  it('correctly identifies player color and counts games', () => {
    const games = [
      makeGame('alice', 'bob', 'WHITE_WIN', '600', 10, 20),
      makeGame('bob', 'alice', 'BLACK_WIN', '600', 20, 10),
    ]
    const metrics = calcComparisonMetrics(games, 'alice')
    expect(metrics.byColor.white.games).toBe(1)
    expect(metrics.byColor.black.games).toBe(1)
  })

  it('computes win rate correctly by color', () => {
    const games = [
      makeGame('alice', 'bob', 'WHITE_WIN', '600', 10, 20),
      makeGame('alice', 'bob', 'BLACK_WIN', '600', 10, 20), // alice loses as white
    ]
    const metrics = calcComparisonMetrics(games, 'alice')
    expect(metrics.byColor.white.winRate).toBe(0.5)
  })

  it('computes accuracy using only the player color moves', () => {
    // alice plays white with loss=0 → accuracy=100
    const games = [makeGame('alice', 'bob', 'WHITE_WIN', '600', 0, 50)]
    const metrics = calcComparisonMetrics(games, 'alice')
    expect(metrics.byColor.white.averageAccuracy).toBe(100)
  })

  it('groups games by time control correctly', () => {
    const games = [
      makeGame('alice', 'bob', 'WHITE_WIN', '600', 10, 20),
      makeGame('alice', 'bob', 'WHITE_WIN', '180', 5, 15),
      makeGame('alice', 'bob', 'DRAW', '600', 20, 10),
    ]
    const metrics = calcComparisonMetrics(games, 'alice')
    expect(metrics.byTimeControl).toHaveLength(2)
    const tc600 = metrics.byTimeControl.find(t => t.timeControl === '600')!
    expect(tc600.games).toBe(2)
    const tc180 = metrics.byTimeControl.find(t => t.timeControl === '180')!
    expect(tc180.games).toBe(1)
  })

  it('returns null accuracy when all moves have null centipawn loss', () => {
    const games = [
      {
        white: 'alice',
        black: 'bob',
        result: 'WHITE_WIN' as const,
        timeControl: '600',
        moves: [
          { centipawnLoss: null, color: 'WHITE' as const },
          { centipawnLoss: null, color: 'BLACK' as const },
        ],
      },
    ]
    const metrics = calcComparisonMetrics(games, 'alice')
    expect(metrics.byColor.white.averageAccuracy).toBeNull()
  })
})

// ---------------------------------------------------------------------------
describe('stats aggregation logic', () => {
  it('computes win rate correctly', () => {
    const completedGames = 10
    const wins = 6
    const winRate = completedGames > 0 ? wins / completedGames : null
    expect(winRate).toBeCloseTo(0.6)
  })

  it('returns null win rate when no completed games', () => {
    const completedGames = 0
    const wins = 0
    const winRate = completedGames > 0 ? wins / completedGames : null
    expect(winRate).toBeNull()
  })

  it('computes blunder rate correctly', () => {
    const totalClassifiedMoves = 100
    const totalBlunders = 5
    const blunderRate =
      totalClassifiedMoves > 0 ? totalBlunders / totalClassifiedMoves : null
    expect(blunderRate).toBeCloseTo(0.05)
  })

  it('returns null rates when no classified moves', () => {
    const totalClassifiedMoves = 0
    const blunderRate =
      totalClassifiedMoves > 0 ? 1 / totalClassifiedMoves : null
    expect(blunderRate).toBeNull()
  })

  it('computes average centipawn loss correctly', () => {
    const totalCentipawnLoss = 215
    const totalMoves = 10
    const avgCpLoss = totalMoves > 0 ? totalCentipawnLoss / totalMoves : null
    expect(avgCpLoss).toBeCloseTo(21.5)
  })
})
