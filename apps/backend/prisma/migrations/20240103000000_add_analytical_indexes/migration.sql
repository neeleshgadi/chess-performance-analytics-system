-- Add analytical indexes to support optimized aggregation queries

-- Covering index on move_analyses for aggregation queries (gameId + centipawnLoss + classification)
CREATE INDEX IF NOT EXISTS "move_analyses_agg_covering_idx"
  ON "move_analyses"("gameId", "centipawnLoss", "classification");

-- Index on games(userId, status, date) for filtered analytical queries
CREATE INDEX IF NOT EXISTS "games_user_status_date_idx"
  ON "games"("userId", "status", "date" DESC);

-- Partial covering index for completed games only
CREATE INDEX IF NOT EXISTS "games_completed_user_tc_date_idx"
  ON "games"("userId", "timeControl", "date" DESC)
  WHERE "status" = 'COMPLETED';

-- Index to support opening queries (move_analyses filtered by moveNumber=1)
CREATE INDEX IF NOT EXISTS "move_analyses_opening_idx"
  ON "move_analyses"("gameId", "moveNumber", "color")
  WHERE "moveNumber" = 1;
