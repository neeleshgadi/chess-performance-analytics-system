/**
 * API-related types for the Chess Performance Analytics System
 */
import { Game, AnalysisStatus } from './game.js';
import { GameAnalysis } from './analysis.js';
import { PlayerStatistics, PerformanceTrend, OpeningStatistics } from './statistics.js';
import { MoveAnalysis } from './analysis.js';
export interface AnalyzeUserRequest {
    username: string;
    timeControls?: string[];
    dateRange?: DateRange;
    maxGames?: number;
}
export interface DateRange {
    start: string;
    end: string;
}
export interface BatchAnalyzeRequest {
    gameIds: string[];
    priority?: 'low' | 'normal' | 'high';
}
export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    error?: ApiError;
    meta?: ResponseMetadata;
}
export interface ApiError {
    code: string;
    message: string;
    details?: Record<string, any>;
}
export interface ResponseMetadata {
    timestamp: string;
    requestId: string;
    pagination?: PaginationInfo;
}
export interface PaginationInfo {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
}
export interface AnalyzeUserResponse {
    userId: string;
    username: string;
    status: AnalysisStatus;
    jobId: string;
    estimatedCompletionTime?: string;
    gamesQueued: number;
}
export interface UserStatusResponse {
    userId: string;
    username: string;
    analysisStatus: AnalysisStatus;
    progress: AnalysisProgress;
    lastAnalyzedAt?: string;
    totalGamesAnalyzed: number;
}
export interface AnalysisProgress {
    totalGames: number;
    completedGames: number;
    failedGames: number;
    currentGame?: string;
    estimatedTimeRemaining?: number;
}
export interface GameListResponse {
    games: GameSummary[];
    pagination: PaginationInfo;
    filters: ActiveFilters;
}
export interface GameSummary {
    id: string;
    chesscomId: string;
    white: string;
    black: string;
    result: string;
    timeControl: string;
    date: string;
    accuracyScore?: number;
    analysisStatus: AnalysisStatus;
}
export interface ActiveFilters {
    timeControls?: string[];
    dateRange?: DateRange;
    results?: string[];
    minAccuracy?: number;
    maxAccuracy?: number;
}
export interface GameDetailsResponse {
    game: Game;
    analysis?: GameAnalysis;
    moves?: MoveAnalysis[];
}
export interface StatsSummaryResponse {
    userId: string;
    username: string;
    statistics: PlayerStatistics[];
    trends: PerformanceTrend[];
    openings: OpeningStatistics[];
    lastUpdated: string;
}
export interface StatsTrendsResponse {
    userId: string;
    trends: PerformanceTrend[];
    timeRange: DateRange;
    granularity: 'daily' | 'weekly' | 'monthly';
}
export interface StatsOpeningsResponse {
    userId: string;
    openings: OpeningStatistics[];
    color: 'white' | 'black' | 'both';
    minGames: number;
}
export interface HealthResponse {
    status: 'ok' | 'degraded' | 'down';
    timestamp: string;
    version: string;
    services: ServiceHealth[];
}
export interface ServiceHealth {
    name: string;
    status: 'ok' | 'degraded' | 'down';
    responseTime?: number;
    lastCheck: string;
}
export interface MetricsResponse {
    system: SystemMetrics;
    application: ApplicationMetrics;
    timestamp: string;
}
export interface SystemMetrics {
    uptime: number;
    memory: MemoryMetrics;
    cpu: CpuMetrics;
}
export interface MemoryMetrics {
    used: number;
    total: number;
    percentage: number;
}
export interface CpuMetrics {
    usage: number;
    loadAverage: number[];
}
export interface ApplicationMetrics {
    totalUsers: number;
    totalGamesAnalyzed: number;
    analysisQueue: QueueMetrics;
    apiRequests: RequestMetrics;
}
export interface QueueMetrics {
    pending: number;
    active: number;
    completed: number;
    failed: number;
}
export interface RequestMetrics {
    total: number;
    successful: number;
    failed: number;
    averageResponseTime: number;
}
