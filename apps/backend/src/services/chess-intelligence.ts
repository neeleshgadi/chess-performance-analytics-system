/**
 * Consolidated chess intelligence service.
 * Single import source for all chess logic — analysis, stats, and player DNA.
 */

// ---------------------------------------------------------------------------
// Analysis calculations (move classification, accuracy, material)
// ---------------------------------------------------------------------------
export {
  calculateCentipawnLoss,
  calculateExpectedPoints,
  calculateExpectedPointLoss,
  calculateAccuracyScore,
  classifyMove,
  calculateMaterial,
} from './analysis-calculator.js'

export type { ClassifyContext } from './analysis-calculator.js'

// ---------------------------------------------------------------------------
// Statistical calculations (accuracy, move distribution, trends, comparison)
// ---------------------------------------------------------------------------
export {
  calcAccuracy,
  calcMoveDistribution,
  getPeriodKey,
  calcComparisonMetrics,
} from './stats-calculator.js'

export type {
  MoveDistribution,
  ComparisonGame,
  ColorMetrics,
  TimeControlMetrics,
  ComparisonMetrics,
  Period,
} from './stats-calculator.js'

// ---------------------------------------------------------------------------
// Player DNA
// ---------------------------------------------------------------------------
export { calculatePlayerDna } from './dna-service.js'

export type { PlayerDna } from './dna-service.js'
