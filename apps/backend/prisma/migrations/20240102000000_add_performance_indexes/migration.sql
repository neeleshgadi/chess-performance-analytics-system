-- Add composite indexes for common query patterns

-- Games table performance indexes
CREATE INDEX IF NOT EXISTS "games_user_date_idx" ON "games"("userId", "date" DESC);
CREATE INDEX IF NOT EXISTS "games_user_timecontrol_idx" ON "games"("userId", "timeControl");
CREATE INDEX IF NOT EXISTS "games_user_status_idx" ON "games"("userId", "status");
CREATE INDEX IF NOT EXISTS "games_date_status_idx" ON "games"("date" DESC, "status");
CREATE INDEX IF NOT EXISTS "games_timecontrol_date_idx" ON "games"("timeControl", "date" DESC);

-- Move analyses performance indexes
CREATE INDEX IF NOT EXISTS "move_analyses_game_move_idx" ON "move_analyses"("gameId", "moveNumber");
CREATE INDEX IF NOT EXISTS "move_analyses_game_color_idx" ON "move_analyses"("gameId", "color");
CREATE INDEX IF NOT EXISTS "move_analyses_classification_centipawn_idx" ON "move_analyses"("classification", "centipawnLoss");
CREATE INDEX IF NOT EXISTS "move_analyses_game_classification_idx" ON "move_analyses"("gameId", "classification");

-- Player statistics performance indexes
CREATE INDEX IF NOT EXISTS "player_statistics_user_lastupdated_idx" ON "player_statistics"("userId", "lastUpdated" DESC);
CREATE INDEX IF NOT EXISTS "player_statistics_timecontrol_accuracy_idx" ON "player_statistics"("timeControl", "averageAccuracy" DESC);

-- Partial indexes for common filtered queries
CREATE INDEX IF NOT EXISTS "games_completed_user_date_idx" ON "games"("userId", "date" DESC) WHERE "status" = 'COMPLETED';
CREATE INDEX IF NOT EXISTS "games_pending_analysis_idx" ON "games"("createdAt") WHERE "status" = 'PENDING';
CREATE INDEX IF NOT EXISTS "games_failed_analysis_idx" ON "games"("updatedAt") WHERE "status" = 'FAILED';

-- Indexes for statistical aggregations
CREATE INDEX IF NOT EXISTS "move_analyses_blunders_idx" ON "move_analyses"("gameId") WHERE "classification" = 'BLUNDER';
CREATE INDEX IF NOT EXISTS "move_analyses_mistakes_idx" ON "move_analyses"("gameId") WHERE "classification" = 'MISTAKE';
CREATE INDEX IF NOT EXISTS "move_analyses_inaccuracies_idx" ON "move_analyses"("gameId") WHERE "classification" = 'INACCURACY';

-- Expression indexes for calculated fields
CREATE INDEX IF NOT EXISTS "games_rating_diff_idx" ON "games"(abs("whiteRating" - "blackRating")) WHERE "whiteRating" IS NOT NULL AND "blackRating" IS NOT NULL;
