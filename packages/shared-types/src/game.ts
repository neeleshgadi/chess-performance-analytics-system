/**
 * Game-related types for the Chess Performance Analytics System
 */

export interface Game {
  id: string;
  chesscomId: string;
  userId: string;
  white: Player;
  black: Player;
  result: GameResult;
  timeControl: TimeControl;
  date: Date;
  pgn: string;
  analysisStatus: AnalysisStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface Player {
  username: string;
  rating: number;
  color: "white" | "black";
}

export type GameResult = "1-0" | "0-1" | "1/2-1/2" | "*";

export interface TimeControl {
  type: "bullet" | "blitz" | "rapid" | "classical" | "correspondence";
  initial: number; // seconds
  increment: number; // seconds
  display: string; // e.g., "10+0", "15+10"
}

export type AnalysisStatus =
  | "pending"
  | "in_progress"
  | "completed"
  | "failed"
  | "cancelled";

export interface GameMetadata {
  event?: string;
  site?: string;
  date: string;
  round?: string;
  white: string;
  black: string;
  result: GameResult;
  whiteElo?: number;
  blackElo?: number;
  timeControl?: string;
  termination?: string;
  eco?: string; // ECO opening code
  opening?: string;
}
