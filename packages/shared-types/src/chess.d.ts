/**
 * Chess-specific types for the Chess Performance Analytics System
 */
export interface ChessPosition {
    fen: string;
    turn: "w" | "b";
    castling: string;
    enPassant: string | null;
    halfmove: number;
    fullmove: number;
}
export interface ChessMove {
    from: string;
    to: string;
    piece: PieceType;
    captured?: PieceType;
    promotion?: PieceType;
    san: string;
    lan: string;
    flags: MoveFlags;
}
export type PieceType = "p" | "n" | "b" | "r" | "q" | "k";
export type PieceColor = "w" | "b";
export interface Piece {
    type: PieceType;
    color: PieceColor;
}
export interface MoveFlags {
    normal: boolean;
    capture: boolean;
    bigPawn: boolean;
    enPassant: boolean;
    promotion: boolean;
    kingSideCastle: boolean;
    queenSideCastle: boolean;
}
export interface Square {
    file: string;
    rank: number;
    color: "light" | "dark";
    piece?: Piece;
}
export interface ChessBoard {
    squares: Square[][];
    position: ChessPosition;
    legalMoves: ChessMove[];
    inCheck: boolean;
    inCheckmate: boolean;
    inStalemate: boolean;
    inDraw: boolean;
}
export interface PgnGame {
    headers: PgnHeaders;
    moves: string[];
    result: string;
}
export interface PgnHeaders {
    Event?: string;
    Site?: string;
    Date?: string;
    Round?: string;
    White?: string;
    Black?: string;
    Result?: string;
    WhiteElo?: string;
    BlackElo?: string;
    TimeControl?: string;
    ECO?: string;
    Opening?: string;
    Variation?: string;
    Termination?: string;
    [key: string]: string | undefined;
}
export interface OpeningInfo {
    eco: string;
    name: string;
    variation?: string;
    moves: string[];
    fen: string;
}
export interface EndgameInfo {
    type: EndgameType;
    material: MaterialBalance;
    evaluation: EndgameEvaluation;
}
export type EndgameType = "KvK" | "KPvK" | "KRvK" | "KQvK" | "KBvK" | "KNvK" | "KRRvKR" | "KQvKR" | "complex";
export interface MaterialBalance {
    white: MaterialCount;
    black: MaterialCount;
    imbalance: number;
}
export interface MaterialCount {
    pawns: number;
    knights: number;
    bishops: number;
    rooks: number;
    queens: number;
    total: number;
}
export interface EndgameEvaluation {
    isTheoreticalDraw: boolean;
    winningChances: number;
    complexity: "simple" | "moderate" | "complex";
    keySquares?: string[];
}
