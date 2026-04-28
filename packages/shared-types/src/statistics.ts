/**
 * Statistics-related types for the Chess Performance Analytics System
 */

export interface PlayerStatistics {
  id: string;
  userId: string;
  timeControl: string;
  totalGames: number;
  averageAccuracy: number;
  averageCentipawnLoss: number;
  brilliantRate: number;
  greatRate: number;
  bestRate: number;
  bookRate: number;
  missRate: number;
  excellentRate: number;
  goodRate: number;
  inaccuracyRate: number;
  mistakeRate: number;
  blunderRate: number;
  winRate: number;
  drawRate: number;
  lossRate: number;
  ratingRange: RatingRange;
  lastUpdated: Date;
}

export interface RatingRange {
  min: number;
  max: number;
  average: number;
}

export interface PerformanceTrend {
  date: string;
  accuracyScore: number;
  centipawnLoss: number;
  gamesPlayed: number;
  rating: number;
}

export interface OpeningStatistics {
  eco: string;
  name: string;
  gamesPlayed: number;
  winRate: number;
  averageAccuracy: number;
  averageCentipawnLoss: number;
  color: "white" | "black" | "both";
}

export interface TimeControlStatistics {
  timeControl: string;
  gamesAnalyzed: number;
  averageAccuracy: number;
  averageCentipawnLoss: number;
  winRate: number;
  blunderRate: number;
  mistakeRate: number;
  inaccuracyRate: number;
  ratingProgression: RatingProgression[];
}

export interface RatingProgression {
  date: string;
  rating: number;
  gamesPlayed: number;
}

export interface ComparisonStatistics {
  userStats: PlayerStatistics;
  peerStats: PlayerStatistics;
  percentileRank: number;
  strengthsAndWeaknesses: StrengthWeakness[];
}

export interface StrengthWeakness {
  category: string;
  userValue: number;
  peerValue: number;
  isStrength: boolean;
  description: string;
}

export interface StatisticalSummary {
  totalGamesAnalyzed: number;
  totalMovesAnalyzed: number;
  overallAccuracy: number;
  improvementTrend: "improving" | "stable" | "declining";
  strongestTimeControl: string;
  weakestTimeControl: string;
  favoriteOpenings: OpeningStatistics[];
  recentPerformance: PerformanceTrend[];
  achievements: Achievement[];
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: Date;
  category: "accuracy" | "consistency" | "improvement" | "milestone";
}
