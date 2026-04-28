/**
 * Analysis-related types for the Chess Performance Analytics System
 */
export interface MoveAnalysis {
    id: string;
    gameId: string;
    moveNumber: number;
    color: "white" | "black";
    move: string;
    san: string;
    fen: string;
    evaluationBefore: number;
    evaluationAfter: number;
    centipawnLoss: number;
    classification: MoveClassification;
    engineDepth: number;
    analysisTime: number;
    bestMove?: string;
    principalVariation?: string[];
    createdAt: Date;
}
export declare enum MoveClassification {
    EXCELLENT = "excellent",
    GOOD = "good",
    INACCURACY = "inaccuracy",
    MISTAKE = "mistake",
    BLUNDER = "blunder"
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
    position: string;
}
export interface AnalysisMetadata {
    engineVersion: string;
    analysisDepth: number;
    totalAnalysisTime: number;
    positionsAnalyzed: number;
    analysisDate: Date;
}
export interface EngineEvaluation {
    centipawns: number;
    mate?: number;
    depth: number;
    nodes: number;
    time: number;
    pv: string[];
    bestMove: string;
}
