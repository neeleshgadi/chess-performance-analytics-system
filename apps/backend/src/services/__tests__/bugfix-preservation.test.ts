/**
 * Preservation Property Tests — Bugfix: Chess Backend Optimization
 *
 * Property 2: Preservation — FEN Evaluation, Move Classification, Accuracy Scoring
 *
 * These tests observe baseline behavior on UNFIXED code.
 * All four functions are pure and unaffected by the bugs being fixed.
 *
 * EXPECTED OUTCOME: All preservation tests PASS on unfixed code.
 * They will continue to pass after the fix, confirming no regressions.
 *
 * Requirements: 3.1, 3.2, 3.3
 */

import { describe, it, expect } from 'vitest'
import * as fc from 'fast-check'
import { MoveClassification } from '@prisma/client'
import {
  classifyMove,
  calculateAccuracyScore,
  type ClassifyContext,
} from '../analysis-calculator.js'
import { calcAccuracy, calcMoveDistribution } from '../stats-calculator.js'

// ---------------------------------------------------------------------------
// Valid MoveClassification values
// ---------------------------------------------------------------------------
const VALID_CLASSIFICATIONS = new Set<MoveClassification>([
  MoveClassification.BEST,
  MoveClassification.BRILLIANT,
  MoveClassification.EXCELLENT,
  MoveClassification.GOOD,
  MoveClassification.INACCURACY,
  MoveClassification.MISTAKE,
  MoveClassification.BLUNDER,
  MoveClassification.GREAT,
  MoveClassification.MISS,
  MoveClassification.BOOK,
])

// Special labels that are exempt from the standard EP band invariants.
// BEST is included because isBest:true overrides the blunder band check.
const EXEMPT_LABELS = new Set<MoveClassification>([
  MoveClassification.BEST,
  MoveClassification.BOOK,
  MoveClassification.BRILLIANT,
  MoveClassification.GREAT,
  MoveClassification.MISS,
])

// ---------------------------------------------------------------------------
// Arbitraries
// ---------------------------------------------------------------------------

/** deltaE in [0, 1] — the EP loss range used by classifyMove with context */
const deltaEArb = fc.float({ min: 0, max: 1, noNaN: true })

/** A ClassifyContext with all optional fields populated */
const classifyContextArb: fc.Arbitrary<ClassifyContext> = fc.record({
  isBest: fc.boolean(),
  isBook: fc.boolean(),
  isSacrifice: fc.boolean(),
  secondBestDeltaE: fc.float({ min: 0, max: 1, noNaN: true }),
  epBefore: fc.float({ min: 0, max: 1, noNaN: true }),
  epAfter: fc.float({ min: 0, max: 1, noNaN: true }),
  outcomeBefore: fc.constantFrom('winning', 'equal', 'losing') as fc.Arbitrary<
    'winning' | 'equal' | 'losing'
  >,
  outcomeAfter: fc.constantFrom('winning', 'equal', 'losing') as fc.Arbitrary<
    'winning' | 'equal' | 'losing'
  >,
  opponentPreviousWasError: fc.boolean(),
  elo: fc.integer({ min: 100, max: 3000 }),
})

/** Array of moves with deltaE in [0, 1] for calculateAccuracyScore */
const deltaEMovesArb = fc.array(
  fc.record({ deltaE: fc.float({ min: 0, max: 1, noNaN: true }) }),
  { minLength: 0, maxLength: 50 }
)

/** Array of moves with centipawnLoss: number | null for calcAccuracy */
const centipawnMovesArb = fc.array(
  fc.record({
    centipawnLoss: fc.oneof(
      fc.constant(null),
      fc.float({ min: 0, max: 500, noNaN: true })
    ),
  }),
  { minLength: 0, maxLength: 50 }
)

/** Array of moves with a random classification string for calcMoveDistribution */
const classificationMovesArb = fc.array(
  fc.record({
    classification: fc.oneof(
      fc.constant(null),
      fc.constantFrom(
        'EXCELLENT',
        'GOOD',
        'INACCURACY',
        'MISTAKE',
        'BLUNDER',
        'BEST',
        'BRILLIANT',
        'GREAT',
        'MISS',
        'BOOK'
      )
    ),
  }),
  { minLength: 1, maxLength: 50 }
)

// ---------------------------------------------------------------------------
// Preservation 1 — classifyMove EP bands
// ---------------------------------------------------------------------------

describe('Preservation 1 — classifyMove EP bands', () => {
  it('property: classifyMove always returns a valid MoveClassification', () => {
    fc.assert(
      fc.property(deltaEArb, classifyContextArb, (deltaE, ctx) => {
        const result = classifyMove(deltaE, ctx)
        expect(VALID_CLASSIFICATIONS.has(result)).toBe(true)
      }),
      { numRuns: 200, seed: 1 }
    )
  })

  it('property: deltaE >= 0.2 → BLUNDER (unless exempt label)', () => {
    fc.assert(
      fc.property(
        fc.float({ min: Math.fround(0.2), max: Math.fround(1), noNaN: true }),
        classifyContextArb,
        (deltaE, ctx) => {
          const result = classifyMove(deltaE, ctx)
          if (!EXEMPT_LABELS.has(result)) {
            expect(result).toBe(MoveClassification.BLUNDER)
          }
        }
      ),
      { numRuns: 200, seed: 2 }
    )
  })

  it('property: deltaE < 0.02 and isBest → BEST or EXCELLENT (unless exempt label)', () => {
    fc.assert(
      fc.property(
        fc.float({ min: Math.fround(0), max: Math.fround(0.019), noNaN: true }),
        classifyContextArb,
        (deltaE, ctx) => {
          const ctxWithBest: ClassifyContext = {
            ...ctx,
            isBest: true,
            isBook: false,
          }
          const result = classifyMove(deltaE, ctxWithBest)
          if (!EXEMPT_LABELS.has(result)) {
            expect([
              MoveClassification.BEST,
              MoveClassification.EXCELLENT,
            ]).toContain(result)
          }
        }
      ),
      { numRuns: 200, seed: 3 }
    )
  })

  it('property: classifyMove is deterministic (same inputs → same output)', () => {
    fc.assert(
      fc.property(deltaEArb, classifyContextArb, (deltaE, ctx) => {
        expect(classifyMove(deltaE, ctx)).toBe(classifyMove(deltaE, ctx))
      }),
      { numRuns: 100, seed: 4 }
    )
  })
})

// ---------------------------------------------------------------------------
// Preservation 2 — calculateAccuracyScore
// ---------------------------------------------------------------------------

describe('Preservation 2 — calculateAccuracyScore', () => {
  it('property: result is always in [0, 100] for any array of deltaE moves', () => {
    fc.assert(
      fc.property(deltaEMovesArb, moves => {
        const score = calculateAccuracyScore(moves)
        expect(score).toBeGreaterThanOrEqual(0)
        expect(score).toBeLessThanOrEqual(100)
      }),
      { numRuns: 200, seed: 5 }
    )
  })

  it('property: empty array returns 100', () => {
    expect(calculateAccuracyScore([])).toBe(100)
  })

  it('property: all perfect moves (deltaE = 0) → score = 100', () => {
    fc.assert(
      fc.property(fc.integer({ min: 1, max: 50 }), n => {
        const moves = Array.from({ length: n }, () => ({ deltaE: 0 }))
        const score = calculateAccuracyScore(moves)
        expect(score).toBeCloseTo(100, 0)
      }),
      { numRuns: 50, seed: 6 }
    )
  })

  it('property: result is finite (never NaN or Infinity)', () => {
    fc.assert(
      fc.property(deltaEMovesArb, moves => {
        const score = calculateAccuracyScore(moves)
        expect(Number.isFinite(score)).toBe(true)
      }),
      { numRuns: 200, seed: 7 }
    )
  })
})

// ---------------------------------------------------------------------------
// Preservation 3 — calcAccuracy
// ---------------------------------------------------------------------------

describe('Preservation 3 — calcAccuracy', () => {
  it('property: returns null iff all centipawnLoss values are null', () => {
    fc.assert(
      fc.property(centipawnMovesArb, moves => {
        const allNull = moves.every(m => m.centipawnLoss === null)
        const result = calcAccuracy(moves)
        if (allNull) {
          expect(result).toBeNull()
        } else {
          expect(result).not.toBeNull()
        }
      }),
      { numRuns: 200, seed: 8 }
    )
  })

  it('property: when not null, result is in [0, 100]', () => {
    fc.assert(
      fc.property(centipawnMovesArb, moves => {
        const result = calcAccuracy(moves)
        if (result !== null) {
          expect(result).toBeGreaterThanOrEqual(0)
          expect(result).toBeLessThanOrEqual(100)
        }
      }),
      { numRuns: 200, seed: 9 }
    )
  })

  it('property: empty array returns null', () => {
    expect(calcAccuracy([])).toBeNull()
  })

  it('property: all-null moves return null', () => {
    fc.assert(
      fc.property(fc.integer({ min: 1, max: 20 }), n => {
        const moves = Array.from({ length: n }, () => ({ centipawnLoss: null }))
        expect(calcAccuracy(moves)).toBeNull()
      }),
      { numRuns: 50, seed: 10 }
    )
  })

  it('property: result is finite when not null', () => {
    fc.assert(
      fc.property(centipawnMovesArb, moves => {
        const result = calcAccuracy(moves)
        if (result !== null) {
          expect(Number.isFinite(result)).toBe(true)
        }
      }),
      { numRuns: 200, seed: 11 }
    )
  })
})

// ---------------------------------------------------------------------------
// Preservation 4 — calcMoveDistribution
// ---------------------------------------------------------------------------

describe('Preservation 4 — calcMoveDistribution', () => {
  it('property: percentages sum to 100 (within floating point tolerance) when total > 0', () => {
    fc.assert(
      fc.property(classificationMovesArb, moves => {
        const dist = calcMoveDistribution(moves)
        if (dist.total > 0) {
          const sum =
            dist.excellentPct +
            dist.goodPct +
            dist.inaccuracyPct +
            dist.mistakePct +
            dist.blunderPct
          expect(sum).toBeCloseTo(100, 1)
        }
      }),
      { numRuns: 200, seed: 12 }
    )
  })

  it('property: all percentage values are in [0, 100]', () => {
    fc.assert(
      fc.property(classificationMovesArb, moves => {
        const dist = calcMoveDistribution(moves)
        for (const pct of [
          dist.excellentPct,
          dist.goodPct,
          dist.inaccuracyPct,
          dist.mistakePct,
          dist.blunderPct,
        ]) {
          expect(pct).toBeGreaterThanOrEqual(0)
          expect(pct).toBeLessThanOrEqual(100)
        }
      }),
      { numRuns: 200, seed: 13 }
    )
  })

  it('property: total equals sum of individual counts', () => {
    fc.assert(
      fc.property(classificationMovesArb, moves => {
        const dist = calcMoveDistribution(moves)
        const countSum =
          dist.excellent +
          dist.good +
          dist.inaccuracy +
          dist.mistake +
          dist.blunder
        expect(dist.total).toBe(countSum)
      }),
      { numRuns: 200, seed: 14 }
    )
  })

  it('property: when total = 0, all percentages are 0', () => {
    // Moves with only non-counted classifications (BEST, BRILLIANT, etc.)
    const nonCountedMoves = [
      { classification: 'BEST' },
      { classification: 'BRILLIANT' },
      { classification: 'GREAT' },
      { classification: 'MISS' },
      { classification: 'BOOK' },
      { classification: null },
    ]
    const dist = calcMoveDistribution(nonCountedMoves)
    expect(dist.total).toBe(0)
    expect(dist.excellentPct).toBe(0)
    expect(dist.goodPct).toBe(0)
    expect(dist.inaccuracyPct).toBe(0)
    expect(dist.mistakePct).toBe(0)
    expect(dist.blunderPct).toBe(0)
  })

  it('property: counts are non-negative integers', () => {
    fc.assert(
      fc.property(classificationMovesArb, moves => {
        const dist = calcMoveDistribution(moves)
        for (const count of [
          dist.excellent,
          dist.good,
          dist.inaccuracy,
          dist.mistake,
          dist.blunder,
          dist.total,
        ]) {
          expect(count).toBeGreaterThanOrEqual(0)
          expect(Number.isInteger(count)).toBe(true)
        }
      }),
      { numRuns: 200, seed: 15 }
    )
  })
})
