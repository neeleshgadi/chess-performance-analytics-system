/**
 * Property-Based Tests for Move Classification Correctness
 *
 * Task 7.3: Write property test for move classification correctness
 *   7.3.1 Generate moves with known centipawn losses
 *   7.3.2 Verify classification matches threshold definitions
 *   7.3.3 Test edge cases at classification boundaries
 *   7.3.4 Validate classification consistency rules
 *
 * Correctness Property 3 (design.md):
 *   For any move with calculated centipawn loss, the classification
 *   (excellent/good/inaccuracy/mistake/blunder) must correspond to the correct
 *   threshold range as defined in the analysis logic.
 *
 * Validates: Requirements 3.3
 */

import { describe, it, expect } from 'vitest'
import * as fc from 'fast-check'
import { MoveClassification } from '@prisma/client'
import { classifyMove, calculateCentipawnLoss } from '../chess-intelligence.js'

// ---------------------------------------------------------------------------
// Severity ordering for consistency properties
// EXCELLENT=0, GOOD=1, INACCURACY=2, MISTAKE=3, BLUNDER=4
// ---------------------------------------------------------------------------
const SEVERITY: Record<MoveClassification, number> = {
  [MoveClassification.EXCELLENT]: 0,
  [MoveClassification.GOOD]: 1,
  [MoveClassification.INACCURACY]: 2,
  [MoveClassification.MISTAKE]: 3,
  [MoveClassification.BLUNDER]: 4,
}

// ---------------------------------------------------------------------------
// Arbitraries: generators for centipawn loss values in each range
// ---------------------------------------------------------------------------

/** EXCELLENT range: 0–10 */
const excellentLossArb = fc.integer({ min: 0, max: 10 })

/** GOOD range: 11–25 */
const goodLossArb = fc.integer({ min: 11, max: 25 })

/** INACCURACY range: 26–99 */
const inaccuracyLossArb = fc.integer({ min: 26, max: 99 })

/** MISTAKE range: 100–299 */
const mistakeLossArb = fc.integer({ min: 100, max: 299 })

/** BLUNDER range: 300–10000 */
const blunderLossArb = fc.integer({ min: 300, max: 10000 })

/** Any non-negative centipawn loss */
const nonNegativeLossArb = fc.integer({ min: 0, max: 10000 })

/** Pair of (evalBefore, evalAfter) for white – produces a known loss */
const whiteEvalPairArb = fc
  .record({
    evalBefore: fc.integer({ min: -1000, max: 1000 }),
    loss: fc.integer({ min: 0, max: 2000 }),
  })
  .map(({ evalBefore, loss }) => ({
    evalBefore,
    evalAfter: evalBefore - loss,
    color: 'white' as const,
    expectedLoss: loss,
  }))

/** Pair of (evalBefore, evalAfter) for black – produces a known loss */
const blackEvalPairArb = fc
  .record({
    evalBefore: fc.integer({ min: -1000, max: 1000 }),
    loss: fc.integer({ min: 0, max: 2000 }),
  })
  .map(({ evalBefore, loss }) => ({
    evalBefore,
    evalAfter: evalBefore + loss,
    color: 'black' as const,
    expectedLoss: loss,
  }))

/** Either white or black eval pair */
const evalPairArb = fc.oneof(whiteEvalPairArb, blackEvalPairArb)

// ---------------------------------------------------------------------------
// Test suite
// ---------------------------------------------------------------------------

describe('Move Classification – Property-Based Tests (Task 7.3)', () => {
  // -------------------------------------------------------------------------
  // 7.3.1  Generate moves with known centipawn losses
  // -------------------------------------------------------------------------
  describe('7.3.1 Generate moves with known centipawn losses', () => {
    it('property: EXCELLENT range generator always produces values in [0, 10]', () => {
      fc.assert(
        fc.property(excellentLossArb, loss => {
          expect(loss).toBeGreaterThanOrEqual(0)
          expect(loss).toBeLessThanOrEqual(10)
        }),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: GOOD range generator always produces values in [11, 25]', () => {
      fc.assert(
        fc.property(goodLossArb, loss => {
          expect(loss).toBeGreaterThanOrEqual(11)
          expect(loss).toBeLessThanOrEqual(25)
        }),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: INACCURACY range generator always produces values in [26, 99]', () => {
      fc.assert(
        fc.property(inaccuracyLossArb, loss => {
          expect(loss).toBeGreaterThanOrEqual(26)
          expect(loss).toBeLessThanOrEqual(99)
        }),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: MISTAKE range generator always produces values in [100, 299]', () => {
      fc.assert(
        fc.property(mistakeLossArb, loss => {
          expect(loss).toBeGreaterThanOrEqual(100)
          expect(loss).toBeLessThanOrEqual(299)
        }),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: BLUNDER range generator always produces values in [300, 10000]', () => {
      fc.assert(
        fc.property(blunderLossArb, loss => {
          expect(loss).toBeGreaterThanOrEqual(300)
          expect(loss).toBeLessThanOrEqual(10000)
        }),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: calculateCentipawnLoss from white eval pair returns the expected loss', () => {
      fc.assert(
        fc.property(
          whiteEvalPairArb,
          ({ evalBefore, evalAfter, color, expectedLoss }) => {
            const computed = calculateCentipawnLoss(
              evalBefore,
              evalAfter,
              color
            )
            expect(computed).toBe(expectedLoss)
          }
        ),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: calculateCentipawnLoss from black eval pair returns the expected loss', () => {
      fc.assert(
        fc.property(
          blackEvalPairArb,
          ({ evalBefore, evalAfter, color, expectedLoss }) => {
            const computed = calculateCentipawnLoss(
              evalBefore,
              evalAfter,
              color
            )
            expect(computed).toBe(expectedLoss)
          }
        ),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: calculateCentipawnLoss always returns a non-negative value', () => {
      fc.assert(
        fc.property(evalPairArb, ({ evalBefore, evalAfter, color }) => {
          const loss = calculateCentipawnLoss(evalBefore, evalAfter, color)
          expect(loss).toBeGreaterThanOrEqual(0)
        }),
        { numRuns: 100, seed: 42 }
      )
    })
  })

  // -------------------------------------------------------------------------
  // 7.3.2  Verify classification matches threshold definitions
  // -------------------------------------------------------------------------
  describe('7.3.2 Verify classification matches threshold definitions', () => {
    it('property: any loss in [0, 10] → EXCELLENT', () => {
      fc.assert(
        fc.property(excellentLossArb, loss => {
          expect(classifyMove(loss)).toBe(MoveClassification.EXCELLENT)
        }),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: any loss in [11, 25] → GOOD', () => {
      fc.assert(
        fc.property(goodLossArb, loss => {
          expect(classifyMove(loss)).toBe(MoveClassification.GOOD)
        }),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: any loss in [26, 99] → INACCURACY', () => {
      fc.assert(
        fc.property(inaccuracyLossArb, loss => {
          expect(classifyMove(loss)).toBe(MoveClassification.INACCURACY)
        }),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: any loss in [100, 299] → MISTAKE', () => {
      fc.assert(
        fc.property(mistakeLossArb, loss => {
          expect(classifyMove(loss)).toBe(MoveClassification.MISTAKE)
        }),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: any loss in [300, 10000] → BLUNDER', () => {
      fc.assert(
        fc.property(blunderLossArb, loss => {
          expect(classifyMove(loss)).toBe(MoveClassification.BLUNDER)
        }),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: classifyMove(calculateCentipawnLoss(...)) returns correct classification based on computed loss', () => {
      fc.assert(
        fc.property(evalPairArb, ({ evalBefore, evalAfter, color }) => {
          const loss = calculateCentipawnLoss(evalBefore, evalAfter, color)
          const classification = classifyMove(loss)

          // Verify the classification matches the loss value
          if (loss <= 10) {
            expect(classification).toBe(MoveClassification.EXCELLENT)
          } else if (loss <= 25) {
            expect(classification).toBe(MoveClassification.GOOD)
          } else if (loss <= 99) {
            expect(classification).toBe(MoveClassification.INACCURACY)
          } else if (loss <= 299) {
            expect(classification).toBe(MoveClassification.MISTAKE)
          } else {
            expect(classification).toBe(MoveClassification.BLUNDER)
          }
        }),
        { numRuns: 100, seed: 42 }
      )
    })
  })

  // -------------------------------------------------------------------------
  // 7.3.3  Test edge cases at classification boundaries
  // -------------------------------------------------------------------------
  describe('7.3.3 Test edge cases at classification boundaries', () => {
    it('boundary: loss = 0 → EXCELLENT', () => {
      expect(classifyMove(0)).toBe(MoveClassification.EXCELLENT)
    })

    it('boundary: loss = 10 (upper EXCELLENT) → EXCELLENT', () => {
      expect(classifyMove(10)).toBe(MoveClassification.EXCELLENT)
    })

    it('boundary: loss = 11 (lower GOOD) → GOOD', () => {
      expect(classifyMove(11)).toBe(MoveClassification.GOOD)
    })

    it('boundary: loss = 25 (upper GOOD) → GOOD', () => {
      expect(classifyMove(25)).toBe(MoveClassification.GOOD)
    })

    it('boundary: loss = 26 (lower INACCURACY) → INACCURACY', () => {
      expect(classifyMove(26)).toBe(MoveClassification.INACCURACY)
    })

    it('boundary: loss = 99 (upper INACCURACY) → INACCURACY', () => {
      expect(classifyMove(99)).toBe(MoveClassification.INACCURACY)
    })

    it('boundary: loss = 100 (lower MISTAKE) → MISTAKE', () => {
      expect(classifyMove(100)).toBe(MoveClassification.MISTAKE)
    })

    it('boundary: loss = 299 (upper MISTAKE) → MISTAKE', () => {
      expect(classifyMove(299)).toBe(MoveClassification.MISTAKE)
    })

    it('boundary: loss = 300 (lower BLUNDER) → BLUNDER', () => {
      expect(classifyMove(300)).toBe(MoveClassification.BLUNDER)
    })

    it('boundary: very large loss (10000+) → BLUNDER', () => {
      fc.assert(
        fc.property(fc.integer({ min: 10000, max: 1_000_000 }), loss => {
          expect(classifyMove(loss)).toBe(MoveClassification.BLUNDER)
        }),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: upper boundary of each range classifies correctly', () => {
      const upperBoundaries: Array<[number, MoveClassification]> = [
        [10, MoveClassification.EXCELLENT],
        [25, MoveClassification.GOOD],
        [99, MoveClassification.INACCURACY],
        [299, MoveClassification.MISTAKE],
      ]
      for (const [loss, expected] of upperBoundaries) {
        expect(classifyMove(loss)).toBe(expected)
      }
    })

    it('property: lower boundary of each range classifies correctly', () => {
      const lowerBoundaries: Array<[number, MoveClassification]> = [
        [0, MoveClassification.EXCELLENT],
        [11, MoveClassification.GOOD],
        [26, MoveClassification.INACCURACY],
        [100, MoveClassification.MISTAKE],
        [300, MoveClassification.BLUNDER],
      ]
      for (const [loss, expected] of lowerBoundaries) {
        expect(classifyMove(loss)).toBe(expected)
      }
    })

    it('property: value just above each boundary transitions to the next classification', () => {
      // 10→11: EXCELLENT→GOOD, 25→26: GOOD→INACCURACY, etc.
      const transitions: Array<
        [number, number, MoveClassification, MoveClassification]
      > = [
        [10, 11, MoveClassification.EXCELLENT, MoveClassification.GOOD],
        [25, 26, MoveClassification.GOOD, MoveClassification.INACCURACY],
        [99, 100, MoveClassification.INACCURACY, MoveClassification.MISTAKE],
        [299, 300, MoveClassification.MISTAKE, MoveClassification.BLUNDER],
      ]
      for (const [below, above, expectedBelow, expectedAbove] of transitions) {
        expect(classifyMove(below)).toBe(expectedBelow)
        expect(classifyMove(above)).toBe(expectedAbove)
      }
    })
  })

  // -------------------------------------------------------------------------
  // 7.3.4  Validate classification consistency rules
  // -------------------------------------------------------------------------
  describe('7.3.4 Validate classification consistency rules', () => {
    it('property: classifyMove is a pure function (same input → same output)', () => {
      fc.assert(
        fc.property(nonNegativeLossArb, loss => {
          const first = classifyMove(loss)
          const second = classifyMove(loss)
          expect(first).toBe(second)
        }),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: classification severity is monotonically non-decreasing as loss increases', () => {
      fc.assert(
        fc.property(nonNegativeLossArb, nonNegativeLossArb, (lossA, lossB) => {
          // Ensure lossA <= lossB
          const [smaller, larger] =
            lossA <= lossB ? [lossA, lossB] : [lossB, lossA]

          const severityA = SEVERITY[classifyMove(smaller)]
          const severityB = SEVERITY[classifyMove(larger)]
          expect(severityA).toBeLessThanOrEqual(severityB)
        }),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: for any lossA < lossB, severity(classifyMove(lossA)) <= severity(classifyMove(lossB))', () => {
      fc.assert(
        fc.property(
          fc.integer({ min: 0, max: 9999 }),
          fc.integer({ min: 1, max: 10000 }),
          (base, delta) => {
            const lossA = base
            const lossB = base + delta // lossB is strictly greater
            const severityA = SEVERITY[classifyMove(lossA)]
            const severityB = SEVERITY[classifyMove(lossB)]
            expect(severityA).toBeLessThanOrEqual(severityB)
          }
        ),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: every possible classification is reachable (all 5 enum values are produced)', () => {
      const allClassifications = new Set<MoveClassification>()

      // Use representative values from each range
      allClassifications.add(classifyMove(0)) // EXCELLENT
      allClassifications.add(classifyMove(15)) // GOOD
      allClassifications.add(classifyMove(50)) // INACCURACY
      allClassifications.add(classifyMove(150)) // MISTAKE
      allClassifications.add(classifyMove(500)) // BLUNDER

      expect(allClassifications.size).toBe(5)
      expect(allClassifications.has(MoveClassification.EXCELLENT)).toBe(true)
      expect(allClassifications.has(MoveClassification.GOOD)).toBe(true)
      expect(allClassifications.has(MoveClassification.INACCURACY)).toBe(true)
      expect(allClassifications.has(MoveClassification.MISTAKE)).toBe(true)
      expect(allClassifications.has(MoveClassification.BLUNDER)).toBe(true)
    })

    it('property: calculateCentipawnLoss always returns non-negative, so classifyMove always receives valid input', () => {
      fc.assert(
        fc.property(evalPairArb, ({ evalBefore, evalAfter, color }) => {
          const loss = calculateCentipawnLoss(evalBefore, evalAfter, color)
          // Loss is non-negative, so classifyMove should never throw
          expect(loss).toBeGreaterThanOrEqual(0)
          expect(() => classifyMove(loss)).not.toThrow()
        }),
        { numRuns: 100, seed: 42 }
      )
    })

    it('property: the set of all possible classifications is exactly the 5 MoveClassification enum values', () => {
      const expectedValues = new Set([
        MoveClassification.EXCELLENT,
        MoveClassification.GOOD,
        MoveClassification.INACCURACY,
        MoveClassification.MISTAKE,
        MoveClassification.BLUNDER,
      ])

      // Property: every classification produced by classifyMove is a valid enum value
      fc.assert(
        fc.property(nonNegativeLossArb, loss => {
          const classification = classifyMove(loss)
          expect(expectedValues.has(classification)).toBe(true)
        }),
        { numRuns: 100, seed: 42 }
      )

      // Deterministically verify all 5 classifications are reachable using
      // one representative value from each range
      const produced = new Set<MoveClassification>([
        classifyMove(0), // EXCELLENT (range 0–10)
        classifyMove(11), // GOOD (range 11–25)
        classifyMove(26), // INACCURACY (range 26–99)
        classifyMove(100), // MISTAKE (range 100–299)
        classifyMove(300), // BLUNDER (range 300+)
      ])
      expect(produced.size).toBe(5)
      expect(produced).toEqual(expectedValues)
    })
  })
})
