/**
 * Pure analysis calculation utilities for chess move classification and accuracy.
 * No database dependencies — all functions operate on plain data.
 */
import { MoveClassification } from '@prisma/client'

export interface ClassifyContext {
  isBest?: boolean
  isBook?: boolean
  isSacrifice?: boolean
  secondBestDeltaE?: number
  epBefore?: number
  epAfter?: number
  outcomeBefore?: 'winning' | 'equal' | 'losing'
  outcomeAfter?: 'winning' | 'equal' | 'losing'
  opponentPreviousWasError?: boolean
  elo?: number
}

/**
 * Calculate centipawn loss for a move.
 * Stockfish scores are from white's perspective (positive = white advantage).
 *
 * @param evalBefore - Engine evaluation before the move (white's perspective)
 * @param evalAfter  - Engine evaluation after the move (white's perspective)
 * @param color      - The color of the player who made the move
 * @returns Centipawn loss (always >= 0)
 */
export function calculateCentipawnLoss(
  evalBefore: number,
  evalAfter: number,
  color: 'white' | 'black'
): number {
  if (color === 'white') {
    return Math.max(0, evalBefore - evalAfter)
  } else {
    return Math.max(0, evalAfter - evalBefore)
  }
}

/**
 * Calculate an accuracy score for a set of moves.
 * Formula: 100 - (totalCentipawnLoss / totalMoves), clamped to [0, 100].
 * Also accepts moves with deltaE for the WDL model.
 *
 * @param moves - Array of move objects with centipawnLoss or deltaE values
 * @returns Accuracy score in the range [0, 100]
 */
export function calculateAccuracyScore(
  moves: Array<{ centipawnLoss?: number; deltaE?: number }>
): number {
  if (moves.length === 0) return 100

  // Support both centipawnLoss and deltaE
  const hasDeltaE = moves.some(m => m.deltaE !== undefined)
  if (hasDeltaE) {
    const totalDeltaE = moves.reduce((sum, m) => sum + (m.deltaE ?? 0), 0)
    const avgDeltaE = totalDeltaE / moves.length
    return Math.min(100, Math.max(0, 100 * (1 - avgDeltaE)))
  }

  const total = moves.reduce((sum, m) => sum + (m.centipawnLoss ?? 0), 0)
  return Math.min(100, Math.max(0, 100 - total / moves.length))
}

/**
 * Convert a centipawn score to an Expected Score (E) in [0, 1].
 * Uses the standard Elo probability curve: E = 1 / (1 + 10^(-cp/400)).
 */
export function calculateExpectedPoints(cp: number): number {
  return 1 / (1 + Math.pow(10, -cp / 400))
}

/**
 * Calculate the loss in expected points for a move.
 */
export function calculateExpectedPointLoss(
  cpBefore: number,
  cpAfter: number,
  color: 'white' | 'black'
): number {
  const eBefore = calculateExpectedPoints(cpBefore)
  const eAfter = calculateExpectedPoints(cpAfter)
  const loss = color === 'white' ? eBefore - eAfter : eAfter - eBefore
  return Math.max(0, loss)
}

/**
 * Classify a move.
 * Accepts either centipawn loss (number) or deltaE (float in [0,1]) as first arg.
 * When called with a small float (deltaE model), uses EP thresholds.
 * When called with an integer centipawn loss, uses cp thresholds.
 */
export function classifyMove(
  loss: number,
  context: ClassifyContext = {}
): MoveClassification {
  if (context.isBook) return MoveClassification.BOOK

  // Detect if we're in deltaE mode (values in [0,1]) or cp mode (values >= 1)
  const isDeltaE =
    (loss >= 0 && loss <= 1 && !Number.isInteger(loss)) || loss === 0

  if (isDeltaE) {
    // WDL / Expected Points model
    if (context.isSacrifice) {
      const threshold = context.elo && context.elo < 1200 ? 0.05 : 0.02
      if (loss <= threshold) return MoveClassification.BRILLIANT
    }
    if (context.isBest && (context.secondBestDeltaE ?? 0) > 0.2) {
      return MoveClassification.GREAT
    }
    if (context.isBest || loss < 0.005) return MoveClassification.BEST
    if (loss < 0.02) return MoveClassification.EXCELLENT
    if (loss < 0.05) return MoveClassification.GOOD
    if (loss < 0.1) return MoveClassification.INACCURACY
    if (loss < 0.2) return MoveClassification.MISTAKE
    return MoveClassification.BLUNDER
  }

  // Centipawn loss model
  if (loss <= 10) return MoveClassification.EXCELLENT
  if (loss <= 25) return MoveClassification.GOOD
  if (loss <= 99) return MoveClassification.INACCURACY
  if (loss <= 299) return MoveClassification.MISTAKE
  return MoveClassification.BLUNDER
}

/**
 * Calculate the material score for a given FEN.
 * Standard weights: P=1, N=3.2, B=3.3, R=5, Q=9.
 *
 * @param fen - FEN string
 * @returns Material score from white's perspective
 */
export function calculateMaterial(fen: string): number {
  const [pieces] = fen.split(' ')
  let score = 0
  const weights: Record<string, number> = {
    P: 1,
    N: 3.2,
    B: 3.3,
    R: 5,
    Q: 9,
    p: -1,
    n: -3.2,
    b: -3.3,
    r: -5,
    q: -9,
  }
  for (const char of pieces) {
    if (weights[char] !== undefined) {
      score += weights[char]
    }
  }
  return score
}
