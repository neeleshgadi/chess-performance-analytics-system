/**
 * Performance tests for Chess Performance Analytics backend.
 *
 * Covers:
 *   6.4.1 - Load test: concurrent requests (simulated via Promise.all on pure functions)
 *   6.4.2 - Stress test: analysis engine with large datasets (1000+ moves)
 *   6.4.3 - Database performance: aggregation logic with large in-memory datasets
 *   6.4.4 - Memory usage: batch processing of large datasets
 */

import { describe, it, expect } from 'vitest'
import {
  calculateCentipawnLoss,
  calculateAccuracyScore,
  classifyMove,
} from '../../services/chess-intelligence.js'
import {
  calcAccuracy,
  calcMoveDistribution,
  calcComparisonMetrics,
} from '../../services/chess-intelligence.js'
import type { ComparisonGame } from '../../services/chess-intelligence.js'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Generate an array of move objects with random centipawn losses */
function generateMoves(count: number): Array<{ centipawnLoss: number }> {
  return Array.from({ length: count }, (_, i) => ({
    centipawnLoss: Math.abs(Math.sin(i) * 150), // deterministic, varied
  }))
}

/** Generate a move with evalBefore/evalAfter for calculateCentipawnLoss */
function generateRawMoves(
  count: number
): Array<{ evalBefore: number; evalAfter: number; color: 'white' | 'black' }> {
  return Array.from({ length: count }, (_, i) => ({
    evalBefore: Math.sin(i) * 200,
    evalAfter: Math.sin(i + 1) * 200,
    color: i % 2 === 0 ? 'white' : 'black',
  }))
}

/** Generate a ComparisonGame with a given number of moves */
function generateGame(index: number, movesPerGame: number): ComparisonGame {
  const results: ComparisonGame['result'][] = ['WHITE_WIN', 'BLACK_WIN', 'DRAW']
  const timeControls = ['600', '180', '60', '900']
  return {
    white: index % 2 === 0 ? 'testuser' : 'opponent',
    black: index % 2 === 0 ? 'opponent' : 'testuser',
    result: results[index % 3],
    timeControl: timeControls[index % 4],
    moves: Array.from({ length: movesPerGame }, (_, j) => ({
      centipawnLoss: Math.abs(Math.sin(index + j) * 80),
      color: j % 2 === 0 ? ('WHITE' as const) : ('BLACK' as const),
    })),
  }
}

// ---------------------------------------------------------------------------
// 6.4.1 — Load test: concurrent requests (pure-function concurrency)
// ---------------------------------------------------------------------------

describe('6.4.1 Load test: concurrent requests', () => {
  it('handles 10 concurrent calculateAccuracyScore calls within 200ms', async () => {
    const moves = generateMoves(40)
    const concurrency = 10

    const start = performance.now()
    await Promise.all(
      Array.from({ length: concurrency }, () =>
        Promise.resolve(calculateAccuracyScore(moves))
      )
    )
    const elapsed = performance.now() - start

    expect(elapsed).toBeLessThan(200)
  })

  it('handles 10 concurrent calculateCentipawnLoss calls within 200ms', async () => {
    const concurrency = 10
    const start = performance.now()

    await Promise.all(
      Array.from({ length: concurrency }, (_, i) =>
        Promise.resolve(calculateCentipawnLoss(100 + i, 80 + i, 'white'))
      )
    )
    const elapsed = performance.now() - start

    expect(elapsed).toBeLessThan(200)
  })

  it('handles 10 concurrent classifyMove calls within 200ms', async () => {
    const concurrency = 10
    const start = performance.now()

    await Promise.all(
      Array.from({ length: concurrency }, (_, i) =>
        Promise.resolve(classifyMove(i * 30))
      )
    )
    const elapsed = performance.now() - start

    expect(elapsed).toBeLessThan(200)
  })

  it('handles 50 concurrent mixed analysis calls within 500ms', async () => {
    const moves = generateMoves(40)
    const concurrency = 50

    const start = performance.now()
    await Promise.all(
      Array.from({ length: concurrency }, (_, i) => {
        const op = i % 3
        if (op === 0) return Promise.resolve(calculateAccuracyScore(moves))
        if (op === 1)
          return Promise.resolve(calculateCentipawnLoss(100, 80, 'white'))
        return Promise.resolve(classifyMove(i * 10))
      })
    )
    const elapsed = performance.now() - start

    expect(elapsed).toBeLessThan(500)
  })
})

// ---------------------------------------------------------------------------
// 6.4.2 — Stress test: analysis engine with large datasets
// ---------------------------------------------------------------------------

describe('6.4.2 Stress test: analysis engine with large datasets', () => {
  it('calculateCentipawnLoss processes 1000 moves in under 1 second', () => {
    const rawMoves = generateRawMoves(1000)

    const start = performance.now()
    for (const m of rawMoves) {
      calculateCentipawnLoss(m.evalBefore, m.evalAfter, m.color)
    }
    const elapsed = performance.now() - start

    expect(elapsed).toBeLessThan(1000)
  })

  it('calculateAccuracyScore processes 1000-move dataset in under 1 second', () => {
    const moves = generateMoves(1000)

    const start = performance.now()
    const score = calculateAccuracyScore(moves)
    const elapsed = performance.now() - start

    expect(elapsed).toBeLessThan(1000)
    expect(score).toBeGreaterThanOrEqual(0)
    expect(score).toBeLessThanOrEqual(100)
  })

  it('classifyMove processes 1000 moves in under 1 second', () => {
    const losses = Array.from({ length: 1000 }, (_, i) => (i * 7) % 500)

    const start = performance.now()
    const results = losses.map(classifyMove)
    const elapsed = performance.now() - start

    expect(elapsed).toBeLessThan(1000)
    expect(results).toHaveLength(1000)
  })

  it('full pipeline (loss → classify → accuracy) for 1000 moves in under 1 second', () => {
    const rawMoves = generateRawMoves(1000)

    const start = performance.now()
    const processed = rawMoves.map(m => {
      const loss = calculateCentipawnLoss(m.evalBefore, m.evalAfter, m.color)
      const classification = classifyMove(loss)
      return { centipawnLoss: loss, classification }
    })
    const accuracy = calculateAccuracyScore(processed)
    const elapsed = performance.now() - start

    expect(elapsed).toBeLessThan(1000)
    expect(accuracy).toBeGreaterThanOrEqual(0)
    expect(accuracy).toBeLessThanOrEqual(100)
  })
})

// ---------------------------------------------------------------------------
// 6.4.3 — Database performance: aggregation logic with large in-memory datasets
// ---------------------------------------------------------------------------

describe('6.4.3 Database performance: aggregation with large in-memory datasets', () => {
  it('calcAccuracy aggregates 100 games × 40 moves in under 500ms', () => {
    const gamesCount = 100
    const movesPerGame = 40

    const start = performance.now()
    for (let g = 0; g < gamesCount; g++) {
      const moves = Array.from({ length: movesPerGame }, (_, i) => ({
        centipawnLoss: Math.abs(Math.sin(g + i) * 100) as number | null,
      }))
      calcAccuracy(moves)
    }
    const elapsed = performance.now() - start

    expect(elapsed).toBeLessThan(500)
  })

  it('calcMoveDistribution aggregates 100 games × 40 moves in under 500ms', () => {
    const classifications = [
      'EXCELLENT',
      'GOOD',
      'INACCURACY',
      'MISTAKE',
      'BLUNDER',
      null,
    ]
    const gamesCount = 100
    const movesPerGame = 40

    const start = performance.now()
    for (let g = 0; g < gamesCount; g++) {
      const moves = Array.from({ length: movesPerGame }, (_, i) => ({
        classification: classifications[(g + i) % classifications.length],
      }))
      calcMoveDistribution(moves)
    }
    const elapsed = performance.now() - start

    expect(elapsed).toBeLessThan(500)
  })

  it('calcComparisonMetrics aggregates 100 games × 40 moves in under 500ms', () => {
    const games = Array.from({ length: 100 }, (_, i) => generateGame(i, 40))

    const start = performance.now()
    const metrics = calcComparisonMetrics(games, 'testuser')
    const elapsed = performance.now() - start

    expect(elapsed).toBeLessThan(500)
    expect(metrics.byColor.white.games + metrics.byColor.black.games).toBe(100)
  })

  it('full aggregation pipeline for 200 games × 40 moves in under 500ms', () => {
    const games = Array.from({ length: 200 }, (_, i) => generateGame(i, 40))

    const start = performance.now()
    // Simulate what stats-aggregator does: accuracy + distribution per game
    for (const game of games) {
      calcAccuracy(game.moves)
      calcMoveDistribution(
        game.moves.map(m => ({
          classification:
            m.centipawnLoss !== null ? classifyMove(m.centipawnLoss) : null,
        }))
      )
    }
    calcComparisonMetrics(games, 'testuser')
    const elapsed = performance.now() - start

    expect(elapsed).toBeLessThan(500)
  })
})

// ---------------------------------------------------------------------------
// 6.4.4 — Memory usage: batch processing of large datasets
// ---------------------------------------------------------------------------

describe('6.4.4 Memory usage during batch processing', () => {
  it('memory increase stays under 50MB when processing 1000 games worth of moves', () => {
    const movesPerGame = 40
    const totalGames = 1000
    const totalMoves = movesPerGame * totalGames // 40,000 moves

    // Force GC if available (Node.js --expose-gc flag)
    if (typeof global.gc === 'function') global.gc()

    const memBefore = process.memoryUsage().heapUsed

    // Process all moves through the full pipeline
    const rawMoves = generateRawMoves(totalMoves)
    const processed = rawMoves.map(m => {
      const loss = calculateCentipawnLoss(m.evalBefore, m.evalAfter, m.color)
      return { centipawnLoss: loss }
    })
    calculateAccuracyScore(processed)

    const memAfter = process.memoryUsage().heapUsed
    const memDeltaMB = (memAfter - memBefore) / (1024 * 1024)

    expect(memDeltaMB).toBeLessThan(50)
  })

  it('memory increase stays under 50MB when classifying 40000 moves', () => {
    const totalMoves = 40_000

    if (typeof global.gc === 'function') global.gc()

    const memBefore = process.memoryUsage().heapUsed

    const losses = Array.from({ length: totalMoves }, (_, i) => (i * 7) % 500)
    const classifications = losses.map(classifyMove)

    const memAfter = process.memoryUsage().heapUsed
    const memDeltaMB = (memAfter - memBefore) / (1024 * 1024)

    expect(classifications).toHaveLength(totalMoves)
    expect(memDeltaMB).toBeLessThan(50)
  })

  it('memory increase stays under 50MB for batch aggregation of 500 games', () => {
    const gamesCount = 500
    const movesPerGame = 40

    if (typeof global.gc === 'function') global.gc()

    const memBefore = process.memoryUsage().heapUsed

    const games = Array.from({ length: gamesCount }, (_, i) =>
      generateGame(i, movesPerGame)
    )
    calcComparisonMetrics(games, 'testuser')

    const memAfter = process.memoryUsage().heapUsed
    const memDeltaMB = (memAfter - memBefore) / (1024 * 1024)

    expect(memDeltaMB).toBeLessThan(50)
  })
})
