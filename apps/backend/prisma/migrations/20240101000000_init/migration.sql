-- CreateEnum
CREATE TYPE "GameResult" AS ENUM ('WHITE_WIN', 'BLACK_WIN', 'DRAW');

-- CreateEnum
CREATE TYPE "AnalysisStatus" AS ENUM ('PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED');

-- CreateEnum
CREATE TYPE "PieceColor" AS ENUM ('WHITE', 'BLACK');

-- CreateEnum
CREATE TYPE "MoveClassification" AS ENUM ('EXCELLENT', 'GOOD', 'INACCURACY', 'MISTAKE', 'BLUNDER');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "games" (
    "id" TEXT NOT NULL,
    "chesscomId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "white" TEXT NOT NULL,
    "black" TEXT NOT NULL,
    "whiteRating" INTEGER,
    "blackRating" INTEGER,
    "result" "GameResult" NOT NULL,
    "timeControl" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "pgn" TEXT NOT NULL,
    "status" "AnalysisStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "games_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "move_analyses" (
    "id" TEXT NOT NULL,
    "gameId" TEXT NOT NULL,
    "moveNumber" INTEGER NOT NULL,
    "color" "PieceColor" NOT NULL,
    "move" TEXT NOT NULL,
    "fen" TEXT NOT NULL,
    "evaluationBefore" DOUBLE PRECISION,
    "evaluationAfter" DOUBLE PRECISION,
    "centipawnLoss" DOUBLE PRECISION,
    "classification" "MoveClassification",
    "engineDepth" INTEGER,
    "analysisTime" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "move_analyses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "player_statistics" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "timeControl" TEXT NOT NULL,
    "totalGames" INTEGER NOT NULL DEFAULT 0,
    "averageAccuracy" DOUBLE PRECISION,
    "averageCentipawnLoss" DOUBLE PRECISION,
    "blunderRate" DOUBLE PRECISION,
    "mistakeRate" DOUBLE PRECISION,
    "inaccuracyRate" DOUBLE PRECISION,
    "winRate" DOUBLE PRECISION,
    "lastUpdated" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "player_statistics_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_username_key" ON "users"("username");

-- CreateIndex
CREATE UNIQUE INDEX "games_chesscomId_key" ON "games"("chesscomId");

-- CreateIndex
CREATE INDEX "games_userId_idx" ON "games"("userId");

-- CreateIndex
CREATE INDEX "games_date_idx" ON "games"("date");

-- CreateIndex
CREATE INDEX "games_timeControl_idx" ON "games"("timeControl");

-- CreateIndex
CREATE INDEX "games_status_idx" ON "games"("status");

-- CreateIndex
CREATE INDEX "move_analyses_gameId_idx" ON "move_analyses"("gameId");

-- CreateIndex
CREATE INDEX "move_analyses_classification_idx" ON "move_analyses"("classification");

-- CreateIndex
CREATE UNIQUE INDEX "player_statistics_userId_timeControl_key" ON "player_statistics"("userId", "timeControl");

-- CreateIndex
CREATE INDEX "player_statistics_userId_idx" ON "player_statistics"("userId");

-- AddForeignKey
ALTER TABLE "games" ADD CONSTRAINT "games_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "move_analyses" ADD CONSTRAINT "move_analyses_gameId_fkey" FOREIGN KEY ("gameId") REFERENCES "games"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "player_statistics" ADD CONSTRAINT "player_statistics_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;