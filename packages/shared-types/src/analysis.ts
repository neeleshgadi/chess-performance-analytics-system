/**
 * Analysis-related types for the Chess Performance Analytics System
 */

export interface MoveAnalysis {
  id: string;
  gameId: string;
  moveNumber: number;
  color: "white" | "black";
  move: string;
  san: string; // Standard Algebraic Notation
  fen: string; // Position after the move
  evaluationBefore: number; // Centipawns
  evaluationAfter: number; // Centipawns
  centipawnLoss: number;
  classification: MoveClassification;
  engineDepth: number;
  analysisTime: number; // milliseconds
  bestMove?: string;
  principalVariation?: string[];
  createdAt: Date;
}

export enum MoveClassification {
  BRILLIANT = "BRILLIANT",
  GREAT = "GREAT",
  BEST = "BEST",
  BOOK = "BOOK",
  MISS = "MISS",
  EXCELLENT = "EXCELLENT",
  GOOD = "GOOD",
  INACCURACY = "INACCURACY",
  MISTAKE = "MISTAKE",
  BLUNDER = "BLUNDER",
}

export interface GameAnalysis {
  id: string;
  gameId: string;
  accuracyScore: number;
  totalMoves: number;
  averageCentipawnLoss: number;
  moveClassification: MoveDistribution;
  openingAccuracy: number;
  middlegameAccuracy: number;
  endgameAccuracy: number;
  timeUsage: TimeUsageAnalysis;
  criticalMoments: CriticalMoment[];
  analysisMetadata: AnalysisMetadata;
  createdAt: Date;
  updatedAt: Date;
}

export interface MoveDistribution {
  brilliant: number;
  great: number;
  best: number;
  book: number;
  miss: number;
  excellent: number;
  good: number;
  inaccuracies: number;
  mistakes: number;
  blunders: number;
}

export interface TimeUsageAnalysis {
  averageTimePerMove: number;
  timeInOpening: number;
  timeInMiddlegame: number;
  timeInEndgame: number;
  timePressureMoves: number;
}

export interface CriticalMoment {
  moveNumber: number;
  color: "white" | "black";
  evaluationSwing: number;
  description: string;
  position: string; // FEN
}

export interface AnalysisMetadata {
  engineVersion: string;
  analysisDepth: number;
  totalAnalysisTime: number; // milliseconds
  positionsAnalyzed: number;
  analysisDate: Date;
}

export interface EngineEvaluation {
  centipawns: number;
  mate?: number; // Mate in X moves
  depth: number;
  nodes: number;
  time: number; // milliseconds
  pv: string[]; // Principal variation
  bestMove: string;
}
