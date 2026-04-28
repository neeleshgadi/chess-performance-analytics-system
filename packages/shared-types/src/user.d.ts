/**
 * User-related types for the Chess Performance Analytics System
 */
export interface User {
    id: string;
    chesscomUsername: string;
    displayName?: string;
    avatar?: string;
    country?: string;
    title?: string;
    isVerified: boolean;
    joinedAt: Date;
    lastAnalyzedAt?: Date;
    totalGamesAnalyzed: number;
    createdAt: Date;
    updatedAt: Date;
}
export interface UserProfile {
    username: string;
    playerId: number;
    title?: string;
    status: "basic" | "premium" | "mod" | "staff";
    name?: string;
    avatar?: string;
    location?: string;
    country: string;
    joined: number;
    lastOnline: number;
    followers: number;
    isStreamer: boolean;
    verified: boolean;
}
export interface UserStats {
    chessDaily?: ChessStats;
    chess960Daily?: ChessStats;
    chessRapid?: ChessStats;
    chessBlitz?: ChessStats;
    chessBullet?: ChessStats;
    tactics?: TacticsStats;
}
export interface ChessStats {
    last: GameStats;
    best: GameStats;
    record: Record;
    tournament?: TournamentStats;
}
export interface GameStats {
    rating: number;
    date: number;
    rd: number;
}
export interface Record {
    win: number;
    loss: number;
    draw: number;
}
export interface TournamentStats {
    count: number;
    withdraw: number;
    points: number;
    highestFinish: number;
}
export interface TacticsStats {
    highest: GameStats;
    lowest: GameStats;
}
