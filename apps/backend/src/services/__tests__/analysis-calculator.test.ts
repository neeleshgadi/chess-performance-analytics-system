/**
 * Unit tests for analysis-calculator.ts
 * Covers: calculateCentipawnLoss, calculateAccuracyScore, classifyMove
 * Uses known datasets to verify mathematical correctness.
 */
import { describe, it, expect } from 'vitest'
import {
  calculateCentipawnLoss,
  calculateAccuracyScore,
  classifyMove,
} from '../chess-intelligence.js'
import { MoveClassification } from '@prisma/client'

// ---------------------------------------------------------------------------
// calculateCentipawnLoss
// ---------------------------------------------------------------------------

describe('calculateCentipawnLoss', () => {
  describe('white player', () => {
    it('returns 0 when white improves their position', () => {
      // evalBefore=10, evalAfter=30 → white gained, no loss
      expect(calculateCentipawnLoss(10, 30, 'white')).toBe(0)
    })

    it('returns the difference when white loses advantage', () => {
      // evalBefore=50, evalAfter=20 → loss = 30
      expect(calculateCentipawnLoss(50, 20, 'white')).toBe(30)
    })

    it('returns 0 when evaluation is unchanged', () => {
      expect(calculateCentipawnLoss(25, 25, 'white')).toBe(0)
    })

    it('handles large centipawn swings (blunder)', () => {
      // evalBefore=200, evalAfter=-150 → loss = 350
      expect(calculateCentipawnLoss(200, -150, 'white')).toBe(350)
    })

    it('handles negative evaluations (black is winning)', () => {
      // evalBefore=-100, evalAfter=-50 → white improved, no loss
      expect(calculateCentipawnLoss(-100, -50, 'white')).toBe(0)
    })

    it('handles negative evaluations where white loses more', () => {
      // evalBefore=-50, evalAfter=-200 → loss = 150
      expect(calculateCentipawnLoss(-50, -200, 'white')).toBe(150)
    })
  })

  describe('black player', () => {
    it('returns 0 when black improves their position', () => {
      // evalBefore=50, evalAfter=20 → black gained (lower is better for black)
      expect(calculateCentipawnLoss(50, 20, 'black')).toBe(0)
    })

    it('returns the difference when black loses advantage', () => {
      // evalBefore=20, evalAfter=50 → black lost 30cp of advantage
      expect(calculateCentipawnLoss(20, 50, 'black')).toBe(30)
    })

    it('returns 0 when evaluation is unchanged', () => {
      expect(calculateCentipawnLoss(-30, -30, 'black')).toBe(0)
    })

    it('handles large centipawn swings (blunder)', () => {
      // evalBefore=-200, evalAfter=150 → black blundered, loss = 350
      expect(calculateCentipawnLoss(-200, 150, 'black')).toBe(350)
    })

    it('handles negative evaluations (black is winning)', () => {
      // evalBefore=-100, evalAfter=-200 → black improved, no loss
      expect(calculateCentipawnLoss(-100, -200, 'black')).toBe(0)
    })
  })

  describe('edge cases', () => {
    it('always returns a non-negative value', () => {
      // Regardless of inputs, result must be >= 0
      expect(calculateCentipawnLoss(0, 1000, 'white')).toBeGreaterThanOrEqual(0)
      expect(calculateCentipawnLoss(1000, 0, 'black')).toBeGreaterThanOrEqual(0)
    })

    it('handles zero evaluations', () => {
      expect(calculateCentipawnLoss(0, 0, 'white')).toBe(0)
      expect(calculateCentipawnLoss(0, 0, 'black')).toBe(0)
    })
  })
})

// ---------------------------------------------------------------------------
// calculateAccuracyScore
// ---------------------------------------------------------------------------

describe('calculateAccuracyScore', () => {
  it('returns 100 for empty moves array', () => {
    expect(calculateAccuracyScore([])).toBe(100)
  })

  it('returns 100 when all moves have 0 centipawn loss', () => {
    const moves = [
      { centipawnLoss: 0 },
      { centipawnLoss: 0 },
      { centipawnLoss: 0 },
    ]
    expect(calculateAccuracyScore(moves)).toBe(100)
  })

  it('calculates correctly: 100 - (totalLoss / count)', () => {
    // 4 moves: 0, 10, 20, 30 → avg = 15 → accuracy = 85
    const moves = [
      { centipawnLoss: 0 },
      { centipawnLoss: 10 },
      { centipawnLoss: 20 },
      { centipawnLoss: 30 },
    ]
    expect(calculateAccuracyScore(moves)).toBe(85)
  })

  it('clamps to 0 when average loss exceeds 100', () => {
    const moves = [{ centipawnLoss: 200 }, { centipawnLoss: 200 }]
    expect(calculateAccuracyScore(moves)).toBe(0)
  })

  it('clamps to 100 when loss is negative (defensive)', () => {
    const moves = [{ centipawnLoss: -50 }]
    expect(calculateAccuracyScore(moves)).toBe(100)
  })

  it('handles a single move with known loss', () => {
    // loss=40 → accuracy = 60
    expect(calculateAccuracyScore([{ centipawnLoss: 40 }])).toBe(60)
  })

  it('handles a single perfect move', () => {
    expect(calculateAccuracyScore([{ centipawnLoss: 0 }])).toBe(100)
  })

  it('handles a single blunder (loss=300)', () => {
    // 100 - 300 = -200 → clamped to 0
    expect(calculateAccuracyScore([{ centipawnLoss: 300 }])).toBe(0)
  })

  it('computes fractional accuracy correctly', () => {
    // 3 moves: 0, 0, 15 → avg = 5 → accuracy = 95
    const moves = [
      { centipawnLoss: 0 },
      { centipawnLoss: 0 },
      { centipawnLoss: 15 },
    ]
    expect(calculateAccuracyScore(moves)).toBeCloseTo(95, 5)
  })

  it('handles a realistic game dataset', () => {
    // 10 moves with mixed losses
    const moves = [
      { centipawnLoss: 0 },
      { centipawnLoss: 5 },
      { centipawnLoss: 0 },
      { centipawnLoss: 15 },
      { centipawnLoss: 0 },
      { centipawnLoss: 8 },
      { centipawnLoss: 0 },
      { centipawnLoss: 2 },
      { centipawnLoss: 0 },
      { centipawnLoss: 10 },
    ]
    // total = 40, avg = 4, accuracy = 96
    expect(calculateAccuracyScore(moves)).toBeCloseTo(96, 5)
  })
})

// ---------------------------------------------------------------------------
// classifyMove
// ---------------------------------------------------------------------------

describe('classifyMove', () => {
  describe('EXCELLENT threshold (loss <= 10)', () => {
    it('classifies 0 centipawn loss as EXCELLENT', () => {
      expect(classifyMove(0)).toBe(MoveClassification.EXCELLENT)
    })

    it('classifies 5 centipawn loss as EXCELLENT', () => {
      expect(classifyMove(5)).toBe(MoveClassification.EXCELLENT)
    })

    it('classifies exactly 10 centipawn loss as EXCELLENT', () => {
      expect(classifyMove(10)).toBe(MoveClassification.EXCELLENT)
    })
  })

  describe('GOOD threshold (loss 11–25)', () => {
    it('classifies 11 centipawn loss as GOOD', () => {
      expect(classifyMove(11)).toBe(MoveClassification.GOOD)
    })

    it('classifies 18 centipawn loss as GOOD', () => {
      expect(classifyMove(18)).toBe(MoveClassification.GOOD)
    })

    it('classifies exactly 25 centipawn loss as GOOD', () => {
      expect(classifyMove(25)).toBe(MoveClassification.GOOD)
    })
  })

  describe('INACCURACY threshold (loss 26–99)', () => {
    it('classifies 26 centipawn loss as INACCURACY', () => {
      expect(classifyMove(26)).toBe(MoveClassification.INACCURACY)
    })

    it('classifies 60 centipawn loss as INACCURACY', () => {
      expect(classifyMove(60)).toBe(MoveClassification.INACCURACY)
    })

    it('classifies exactly 99 centipawn loss as INACCURACY', () => {
      expect(classifyMove(99)).toBe(MoveClassification.INACCURACY)
    })
  })

  describe('MISTAKE threshold (loss 100–299)', () => {
    it('classifies 100 centipawn loss as MISTAKE', () => {
      expect(classifyMove(100)).toBe(MoveClassification.MISTAKE)
    })

    it('classifies 200 centipawn loss as MISTAKE', () => {
      expect(classifyMove(200)).toBe(MoveClassification.MISTAKE)
    })

    it('classifies exactly 299 centipawn loss as MISTAKE', () => {
      expect(classifyMove(299)).toBe(MoveClassification.MISTAKE)
    })
  })

  describe('BLUNDER threshold (loss >= 300)', () => {
    it('classifies exactly 300 centipawn loss as BLUNDER', () => {
      expect(classifyMove(300)).toBe(MoveClassification.BLUNDER)
    })

    it('classifies 500 centipawn loss as BLUNDER', () => {
      expect(classifyMove(500)).toBe(MoveClassification.BLUNDER)
    })

    it('classifies very large loss as BLUNDER', () => {
      expect(classifyMove(30000)).toBe(MoveClassification.BLUNDER)
    })
  })

  describe('boundary values', () => {
    const boundaries: Array<[number, MoveClassification]> = [
      [10, MoveClassification.EXCELLENT],
      [11, MoveClassification.GOOD],
      [25, MoveClassification.GOOD],
      [26, MoveClassification.INACCURACY],
      [99, MoveClassification.INACCURACY],
      [100, MoveClassification.MISTAKE],
      [299, MoveClassification.MISTAKE],
      [300, MoveClassification.BLUNDER],
    ]

    it.each(boundaries)(
      'classifies %i centipawn loss as %s',
      (loss, expected) => {
        expect(classifyMove(loss)).toBe(expected)
      }
    )
  })

  describe('known dataset: full game classification', () => {
    it('classifies a realistic set of moves correctly', () => {
      const gameMoves = [
        { loss: 0, expected: MoveClassification.EXCELLENT },
        { loss: 8, expected: MoveClassification.EXCELLENT },
        { loss: 15, expected: MoveClassification.GOOD },
        { loss: 50, expected: MoveClassification.INACCURACY },
        { loss: 150, expected: MoveClassification.MISTAKE },
        { loss: 350, expected: MoveClassification.BLUNDER },
      ]

      for (const { loss, expected } of gameMoves) {
        expect(classifyMove(loss)).toBe(expected)
      }
    })

    it('counts classifications correctly for a known dataset', () => {
      const losses = [0, 5, 10, 11, 25, 26, 99, 100, 299, 300, 500]
      const classifications = losses.map(classifyMove)

      const counts = {
        excellent: classifications.filter(
          c => c === MoveClassification.EXCELLENT
        ).length,
        good: classifications.filter(c => c === MoveClassification.GOOD).length,
        inaccuracy: classifications.filter(
          c => c === MoveClassification.INACCURACY
        ).length,
        mistake: classifications.filter(c => c === MoveClassification.MISTAKE)
          .length,
        blunder: classifications.filter(c => c === MoveClassification.BLUNDER)
          .length,
      }

      expect(counts.excellent).toBe(3) // 0, 5, 10
      expect(counts.good).toBe(2) // 11, 25
      expect(counts.inaccuracy).toBe(2) // 26, 99
      expect(counts.mistake).toBe(2) // 100, 299
      expect(counts.blunder).toBe(2) // 300, 500
    })
  })
})
