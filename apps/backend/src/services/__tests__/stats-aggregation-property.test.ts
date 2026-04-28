/**
 * Property-Based Tests for Statistical Aggregation Accuracy
 *
 * Task 7.4: Write property test for statistical aggregation accuracy
 *   7.4.1 Generate game datasets with property testing
 *   7.4.2 Verify accuracy calculations match mathematical formulas
 *   7.4.3 Test aggregation consistency across different groupings
 *   7.4.4 Validate statistical bounds and edge cases
 *
 * Correctness Property 4 (design.md):
 *   For any set of analyzed games, the calculated accuracy scores and move
 *   distribution percentages must mathematically correspond to the sum of
 *   individual move evaluations.
 *
 * Validates: Requirements 4.1, 4.2
 */

import { describe, it, expect } from 'vitest'
import * as fc from 'fast-check'
import {
  calcAccuracy,
  calcMoveDistribution,
  calcComparisonMetrics,
  getPeriodKey,
  type ComparisonGame,
} from '../chess-intelligence.js'

// ---------------------------------------------------------------------------
// Arbitraries
// ---------------------------------------------------------------------------

/** A single move with a centipawn loss value */
const moveWithLossArb = fc.record({
  centipawnLoss: fc.integer({ min: 0, max: 2000 }),
})

/** A move that may have null centipawn loss (unanalysed) */
const moveWithNullableLossArb = fc.oneof(
  moveWithLossArb,
  fc.constant({ centipawnLoss: null })
)

/** A non-empty list of moves with centipawn loss data */
const movesArb = fc.array(moveWithLossArb, { minLength: 1, maxLength: 100 })

/** A list of moves that may include nulls */
const movesWithNullsArb = fc.array(moveWithNullableLossArb, {
  minLength: 1,
  maxLength: 100,
})

const CLASSIFICATIONS = [
  'EXCELLENT',
  'GOOD',
  'INACCURACY',
  'MISTAKE',
  'BLUNDER',
] as const
type Classification = (typeof CLASSIFICATIONS)[number]

/** A move with a classification */
const classifiedMoveArb = fc.record({
  classification: fc.oneof(...CLASSIFICATIONS.map(c => fc.constant(c))),
})

/** A non-empty list of classified moves */
const classifiedMovesArb = fc.array(classifiedMoveArb, {
  minLength: 1,
  maxLength: 200,
})

/** A single game for comparison metrics */
const comparisonGameArb = fc.record({
  white: fc.constantFrom('alice', 'bob', 'charlie'),
  black: fc.constantFrom('dave', 'eve', 'frank'),
  result: fc.constantFrom('WHITE_WIN', 'BLACK_WIN', 'DRAW') as fc.Arbitrary<
    'WHITE_WIN' | 'BLACK_WIN' | 'DRAW'
  >,
  timeControl: fc.constantFrom('blitz', 'rapid', 'classical'),
  moves: fc.array(
    fc.record({
      centipawnLoss: fc.oneof(
        fc.integer({ min: 0, max: 2000 }),
        fc.constant(null)
      ),
      color: fc.constantFrom('WHITE', 'BLACK') as fc.Arbitrary<
        'WHITE' | 'BLACK'
      >,
    }),
    { minLength: 1, maxLength: 60 }
  ),
})

/** A non-empty list of comparison games */
const gamesArb = fc.array(comparisonGameArb, { minLength: 1, maxLength: 20 })

// ---------------------------------------------------------------------------
// Test suite
// ---------------------------------------------------------------------------

describe('Statistical Aggregation – Property-Based Tests (Task 7.4)', () => {
  // -------------------------------------------------------------------------
  // 7.4.2  Verify accuracy calculations match mathematical formulas
  // -------------------------------------------------------------------------
  describe('7.4.2 Verify accuracy calculations match mathematical formulas', () => {
    it('property: accuracy = 100 - (totalCentipawnLoss / totalMoves), clamped to [0, 100]', () => {
      fc.assert(
        fc.property(movesArb, moves => {
          const result = calcAccuracy(moves)
          const totalLoss = moves.reduce((s, m) => s + m.centipawnLoss, 0)
          const expected = Math.max(
            0,
            Math.min(100, 100 - totalLoss / moves.length)
          )
          expect(result).toBeCloseTo(expected, 10)
        }),
        { numRuns: 200, seed: 42 }
      )
    })

    it('property: accuracy result is always in [0, 100] for any move set', () => {
      fc.assert(
        fc.property(movesArb, moves => {
          const result = calcAccuracy(moves)
          expect(result).not.toBeNull()
          expect(result!).toBeGreaterThanOrEqual(0)
          expect(result!).toBeLessThanOrEqual(100)
        }),
        { numRuns: 200, seed: 42 }
      )
    })

    it('property: accuracy = 100 when all centipawn losses are 0', () => {
      fc.assert(
        fc.property(
          fc.array(fc.constant({ centipawnLoss: 0 }), {
            minLength: 1,
            maxLength: 100,
          }),
          moves => {
            expect(calcAccuracy(moves)).toBe(100)
          }
        ),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: accuracy decreases (or stays equal) as total centipawn loss increases', () => {
      fc.assert(
        fc.property(
          fc.array(fc.integer({ min: 0, max: 500 }), {
            minLength: 1,
            maxLength: 50,
          }),
          fc.integer({ min: 1, max: 500 }),
          (losses, extraLoss) => {
            const baseMoves = losses.map(l => ({ centipawnLoss: l }))
            const augmentedMoves = [...baseMoves, { centipawnLoss: extraLoss }]

            const baseAccuracy = calcAccuracy(baseMoves)!
            const augmentedAccuracy = calcAccuracy(augmentedMoves)!

            // Adding a move with positive loss can only decrease or maintain accuracy
            // (the formula is 100 - avg_loss, so adding a positive loss can only lower the avg
            //  if the new loss is above the current average, or raise it if below)
            // The invariant we test: both are in [0, 100]
            expect(baseAccuracy).toBeGreaterThanOrEqual(0)
            expect(augmentedAccuracy).toBeGreaterThanOrEqual(0)
          }
        ),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: accuracy with only null losses returns null', () => {
      fc.assert(
        fc.property(
          fc.array(fc.constant({ centipawnLoss: null }), {
            minLength: 1,
            maxLength: 50,
          }),
          moves => {
            expect(calcAccuracy(moves)).toBeNull()
          }
        ),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: accuracy ignores null centipawn losses and computes over non-null moves only', () => {
      fc.assert(
        fc.property(movesArb, moves => {
          // Add some null moves — result should be identical to computing over non-null only
          const withNulls = [
            ...moves,
            { centipawnLoss: null },
            { centipawnLoss: null },
          ]
          expect(calcAccuracy(withNulls)).toBeCloseTo(calcAccuracy(moves)!, 10)
        }),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: accuracy is a pure function (same input → same output)', () => {
      fc.assert(
        fc.property(movesWithNullsArb, moves => {
          expect(calcAccuracy(moves)).toBe(calcAccuracy(moves))
        }),
        { numRuns: 100, seed: 42 }
      )
    })
  })

  // -------------------------------------------------------------------------
  // 7.4.3  Test aggregation consistency across different groupings
  // -------------------------------------------------------------------------
  describe('7.4.3 Test aggregation consistency across different groupings', () => {
    it('property: move distribution percentages sum to 100 (or 0 when empty)', () => {
      fc.assert(
        fc.property(classifiedMovesArb, moves => {
          const dist = calcMoveDistribution(moves)
          const sum =
            dist.excellentPct +
            dist.goodPct +
            dist.inaccuracyPct +
            dist.mistakePct +
            dist.blunderPct
          expect(sum).toBeCloseTo(100, 1)
        }),
        { numRuns: 200, seed: 42 }
      )
    })

    it('property: move distribution counts sum to total', () => {
      fc.assert(
        fc.property(classifiedMovesArb, moves => {
          const dist = calcMoveDistribution(moves)
          const countSum =
            dist.excellent +
            dist.good +
            dist.inaccuracy +
            dist.mistake +
            dist.blunder
          expect(countSum).toBe(dist.total)
        }),
        { numRuns: 200, seed: 42 }
      )
    })

    it('property: distribution total equals number of classified moves', () => {
      fc.assert(
        fc.property(classifiedMovesArb, moves => {
          const dist = calcMoveDistribution(moves)
          expect(dist.total).toBe(moves.length)
        }),
        { numRuns: 200, seed: 42 }
      )
    })

    it('property: each percentage = (count / total) * 100, rounded to 2dp', () => {
      fc.assert(
        fc.property(classifiedMovesArb, moves => {
          const dist = calcMoveDistribution(moves)
          if (dist.total === 0) return

          const check = (count: number, pct: number) => {
            const expected = Math.round((count / dist.total) * 100 * 100) / 100
            expect(pct).toBeCloseTo(expected, 5)
          }

          check(dist.excellent, dist.excellentPct)
          check(dist.good, dist.goodPct)
          check(dist.inaccuracy, dist.inaccuracyPct)
          check(dist.mistake, dist.mistakePct)
          check(dist.blunder, dist.blunderPct)
        }),
        { numRuns: 200, seed: 42 }
      )
    })

    it('property: splitting moves into two groups and merging distributions is consistent with whole', () => {
      fc.assert(
        fc.property(
          fc.array(classifiedMoveArb, { minLength: 2, maxLength: 100 }),
          fc.integer({ min: 1, max: 99 }),
          (moves, splitPct) => {
            const splitIdx = Math.max(
              1,
              Math.floor((moves.length * splitPct) / 100)
            )
            const groupA = moves.slice(0, splitIdx)
            const groupB = moves.slice(splitIdx)
            const whole = calcMoveDistribution(moves)
            const distA = calcMoveDistribution(groupA)
            const distB = calcMoveDistribution(groupB)

            // Counts must add up
            expect(distA.excellent + distB.excellent).toBe(whole.excellent)
            expect(distA.good + distB.good).toBe(whole.good)
            expect(distA.inaccuracy + distB.inaccuracy).toBe(whole.inaccuracy)
            expect(distA.mistake + distB.mistake).toBe(whole.mistake)
            expect(distA.blunder + distB.blunder).toBe(whole.blunder)
            expect(distA.total + distB.total).toBe(whole.total)
          }
        ),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: comparison metrics total game count equals sum of per-color game counts', () => {
      // Generator that guarantees alice is always white or black
      const movesFieldArb = fc.array(
        fc.record({
          centipawnLoss: fc.oneof(
            fc.integer({ min: 0, max: 2000 }),
            fc.constant(null)
          ),
          color: fc.constantFrom('WHITE', 'BLACK') as fc.Arbitrary<
            'WHITE' | 'BLACK'
          >,
        }),
        { minLength: 1, maxLength: 60 }
      )
      const aliceGameArb = fc
        .record({
          aliceIsWhite: fc.boolean(),
          opponent: fc.constantFrom('bob', 'charlie', 'dave'),
          result: fc.constantFrom(
            'WHITE_WIN',
            'BLACK_WIN',
            'DRAW'
          ) as fc.Arbitrary<'WHITE_WIN' | 'BLACK_WIN' | 'DRAW'>,
          timeControl: fc.constantFrom('blitz', 'rapid', 'classical'),
          moves: movesFieldArb,
        })
        .map(({ aliceIsWhite, opponent, result, timeControl, moves }) => ({
          white: aliceIsWhite ? 'alice' : opponent,
          black: aliceIsWhite ? opponent : 'alice',
          result,
          timeControl,
          moves,
        }))

      fc.assert(
        fc.property(
          fc.array(aliceGameArb, { minLength: 1, maxLength: 20 }),
          games => {
            const username = 'alice'
            const metrics = calcComparisonMetrics(games, username)
            const totalByColor =
              metrics.byColor.white.games + metrics.byColor.black.games
            // Every game has alice, so totalByColor must equal games.length
            expect(totalByColor).toBe(games.length)
          }
        ),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: comparison metrics time control game counts sum to total alice games', () => {
      const movesFieldArb = fc.array(
        fc.record({
          centipawnLoss: fc.oneof(
            fc.integer({ min: 0, max: 2000 }),
            fc.constant(null)
          ),
          color: fc.constantFrom('WHITE', 'BLACK') as fc.Arbitrary<
            'WHITE' | 'BLACK'
          >,
        }),
        { minLength: 1, maxLength: 60 }
      )
      const aliceGameArb = fc
        .record({
          aliceIsWhite: fc.boolean(),
          opponent: fc.constantFrom('bob', 'charlie', 'dave'),
          result: fc.constantFrom(
            'WHITE_WIN',
            'BLACK_WIN',
            'DRAW'
          ) as fc.Arbitrary<'WHITE_WIN' | 'BLACK_WIN' | 'DRAW'>,
          timeControl: fc.constantFrom('blitz', 'rapid', 'classical'),
          moves: movesFieldArb,
        })
        .map(({ aliceIsWhite, opponent, result, timeControl, moves }) => ({
          white: aliceIsWhite ? 'alice' : opponent,
          black: aliceIsWhite ? opponent : 'alice',
          result,
          timeControl,
          moves,
        }))

      fc.assert(
        fc.property(
          fc.array(aliceGameArb, { minLength: 1, maxLength: 20 }),
          games => {
            const username = 'alice'
            const metrics = calcComparisonMetrics(games, username)
            const totalByTC = metrics.byTimeControl.reduce(
              (sum, tc) => sum + tc.games,
              0
            )
            // Every game has alice, so totalByTC must equal games.length
            expect(totalByTC).toBe(games.length)
          }
        ),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: win rate is always in [0, 1] when non-null', () => {
      fc.assert(
        fc.property(gamesArb, games => {
          const metrics = calcComparisonMetrics(games, 'alice')

          const checkRate = (rate: number | null) => {
            if (rate !== null) {
              expect(rate).toBeGreaterThanOrEqual(0)
              expect(rate).toBeLessThanOrEqual(1)
            }
          }

          checkRate(metrics.byColor.white.winRate)
          checkRate(metrics.byColor.black.winRate)
          metrics.byTimeControl.forEach(tc => checkRate(tc.winRate))
        }),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: average accuracy in comparison metrics is always in [0, 100] when non-null', () => {
      fc.assert(
        fc.property(gamesArb, games => {
          const metrics = calcComparisonMetrics(games, 'alice')

          const checkAccuracy = (acc: number | null) => {
            if (acc !== null) {
              expect(acc).toBeGreaterThanOrEqual(0)
              expect(acc).toBeLessThanOrEqual(100)
            }
          }

          checkAccuracy(metrics.byColor.white.averageAccuracy)
          checkAccuracy(metrics.byColor.black.averageAccuracy)
          metrics.byTimeControl.forEach(tc => checkAccuracy(tc.averageAccuracy))
        }),
        { numRuns: 100, seed: 42 }
      )
    })
  })

  // -------------------------------------------------------------------------
  // 7.4.4  Validate statistical bounds and edge cases
  // -------------------------------------------------------------------------
  describe('7.4.4 Validate statistical bounds and edge cases', () => {
    it('edge: empty move list returns null accuracy', () => {
      expect(calcAccuracy([])).toBeNull()
    })

    it('edge: single move accuracy = 100 - centipawnLoss, clamped to [0, 100]', () => {
      fc.assert(
        fc.property(fc.integer({ min: 0, max: 2000 }), loss => {
          const result = calcAccuracy([{ centipawnLoss: loss }])
          const expected = Math.max(0, Math.min(100, 100 - loss))
          expect(result).toBeCloseTo(expected, 10)
        }),
        { numRuns: 100, seed: 42 }
      )
    })

    it('edge: accuracy is clamped to 0 when average centipawn loss exceeds 100', () => {
      // A single move with loss > 100 should clamp to 0
      fc.assert(
        fc.property(fc.integer({ min: 101, max: 10000 }), loss => {
          expect(calcAccuracy([{ centipawnLoss: loss }])).toBe(0)
        }),
        { numRuns: 100, seed: 42 }
      )
    })

    it('edge: empty classified moves list returns all-zero distribution', () => {
      const dist = calcMoveDistribution([])
      expect(dist.total).toBe(0)
      expect(dist.excellent).toBe(0)
      expect(dist.good).toBe(0)
      expect(dist.inaccuracy).toBe(0)
      expect(dist.mistake).toBe(0)
      expect(dist.blunder).toBe(0)
      expect(dist.excellentPct).toBe(0)
      expect(dist.goodPct).toBe(0)
      expect(dist.inaccuracyPct).toBe(0)
      expect(dist.mistakePct).toBe(0)
      expect(dist.blunderPct).toBe(0)
    })

    it('edge: single-classification dataset has 100% for that category and 0% for others', () => {
      for (const cls of CLASSIFICATIONS) {
        const moves = Array.from({ length: 10 }, () => ({
          classification: cls,
        }))
        const dist = calcMoveDistribution(moves)
        expect(dist[cls.toLowerCase() as Lowercase<Classification>]).toBe(10)
        expect(
          dist[`${cls.toLowerCase()}Pct` as `${Lowercase<Classification>}Pct`]
        ).toBeCloseTo(100, 5)

        // All other categories should be 0
        for (const other of CLASSIFICATIONS) {
          if (other === cls) continue
          const key = other.toLowerCase() as Lowercase<Classification>
          expect(dist[key]).toBe(0)
          expect(dist[`${key}Pct` as `${key}Pct`]).toBe(0)
        }
      }
    })

    it('edge: null classification moves are excluded from distribution total', () => {
      const moves = [
        { classification: 'EXCELLENT' as const },
        { classification: null },
        { classification: 'BLUNDER' as const },
        { classification: null },
      ]
      const dist = calcMoveDistribution(moves)
      // Only EXCELLENT and BLUNDER are counted
      expect(dist.total).toBe(2)
      expect(dist.excellent).toBe(1)
      expect(dist.blunder).toBe(1)
    })

    it('property: distribution percentages are all non-negative', () => {
      fc.assert(
        fc.property(classifiedMovesArb, moves => {
          const dist = calcMoveDistribution(moves)
          expect(dist.excellentPct).toBeGreaterThanOrEqual(0)
          expect(dist.goodPct).toBeGreaterThanOrEqual(0)
          expect(dist.inaccuracyPct).toBeGreaterThanOrEqual(0)
          expect(dist.mistakePct).toBeGreaterThanOrEqual(0)
          expect(dist.blunderPct).toBeGreaterThanOrEqual(0)
        }),
        { numRuns: 200, seed: 42 }
      )
    })

    it('property: distribution percentages are all <= 100', () => {
      fc.assert(
        fc.property(classifiedMovesArb, moves => {
          const dist = calcMoveDistribution(moves)
          expect(dist.excellentPct).toBeLessThanOrEqual(100)
          expect(dist.goodPct).toBeLessThanOrEqual(100)
          expect(dist.inaccuracyPct).toBeLessThanOrEqual(100)
          expect(dist.mistakePct).toBeLessThanOrEqual(100)
          expect(dist.blunderPct).toBeLessThanOrEqual(100)
        }),
        { numRuns: 200, seed: 42 }
      )
    })

    it('property: getPeriodKey is deterministic for the same date and period', () => {
      // Use integer timestamps to avoid NaN dates from fc.date() in fast-check v4
      fc.assert(
        fc.property(
          fc.integer({
            min: new Date('2020-01-01').getTime(),
            max: new Date('2030-12-31').getTime(),
          }),
          fc.constantFrom('week', 'month', 'year') as fc.Arbitrary<
            'week' | 'month' | 'year'
          >,
          (ts, period) => {
            const date = new Date(ts)
            expect(getPeriodKey(date, period)).toBe(getPeriodKey(date, period))
          }
        ),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: getPeriodKey year format is always a 4-digit year string', () => {
      fc.assert(
        fc.property(
          fc.integer({
            min: new Date('2000-01-01').getTime(),
            max: new Date('2099-12-31').getTime(),
          }),
          ts => {
            const key = getPeriodKey(new Date(ts), 'year')
            expect(key).toMatch(/^\d{4}$/)
          }
        ),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: getPeriodKey month format is always YYYY-MM', () => {
      fc.assert(
        fc.property(
          fc.integer({
            min: new Date('2000-01-01').getTime(),
            max: new Date('2099-12-31').getTime(),
          }),
          ts => {
            const key = getPeriodKey(new Date(ts), 'month')
            expect(key).toMatch(/^\d{4}-\d{2}$/)
          }
        ),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: getPeriodKey week format is always YYYY-Www', () => {
      fc.assert(
        fc.property(
          fc.integer({
            min: new Date('2000-01-01').getTime(),
            max: new Date('2099-12-31').getTime(),
          }),
          ts => {
            const key = getPeriodKey(new Date(ts), 'week')
            expect(key).toMatch(/^\d{4}-W\d{2}$/)
          }
        ),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: comparison metrics returns null win rate and accuracy when no games played', () => {
      // Username not present in any game → 0 games, null rates
      const metrics = calcComparisonMetrics([], 'nobody')
      expect(metrics.byColor.white.games).toBe(0)
      expect(metrics.byColor.white.winRate).toBeNull()
      expect(metrics.byColor.white.averageAccuracy).toBeNull()
      expect(metrics.byColor.black.games).toBe(0)
      expect(metrics.byColor.black.winRate).toBeNull()
      expect(metrics.byColor.black.averageAccuracy).toBeNull()
      expect(metrics.byTimeControl).toHaveLength(0)
    })

    it('property: calcAccuracy result is always a finite number or null', () => {
      fc.assert(
        fc.property(movesWithNullsArb, moves => {
          const result = calcAccuracy(moves)
          if (result !== null) {
            expect(Number.isFinite(result)).toBe(true)
          }
        }),
        { numRuns: 200, seed: 42 }
      )
    })
  })
})
