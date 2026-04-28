-- Create materialized views for complex aggregations

-- ---------------------------------------------------------------------------
-- mv_player_accuracy_summary
-- Aggregates per-user accuracy stats from move_analyses joined with games.
-- ---------------------------------------------------------------------------
CREATE MATERIALIZED VIEW IF NOT EXISTS mv_player_accuracy_summary AS
SELECT
  g."userId",
  g."timeControl",
  COUNT(DISTINCT g.id)                                              AS "totalGames",
  SUM(ma."centipawnLoss")                                           AS "cpLossSum",
  COUNT(ma.id) FILTER (WHERE ma."centipawnLoss" IS NOT NULL)        AS "cpLossCount",
  COUNT(ma.id) FILTER (WHERE ma.classification = 'BLUNDER')         AS "blunders",
  COUNT(ma.id) FILTER (WHERE ma.classification = 'MISTAKE')         AS "mistakes",
  COUNT(ma.id) FILTER (WHERE ma.classification = 'INACCURACY')      AS "inaccuracies",
  COUNT(ma.id) FILTER (WHERE ma.classification IS NOT NULL)         AS "classifiedMoves"
FROM games g
LEFT JOIN move_analyses ma ON ma."gameId" = g.id
WHERE g.status = 'COMPLETED'
GROUP BY g."userId", g."timeControl";

-- Unique index required for REFRESH CONCURRENTLY
CREATE UNIQUE INDEX IF NOT EXISTS "mv_player_accuracy_summary_uid_tc_idx"
  ON mv_player_accuracy_summary("userId", "timeControl");

-- ---------------------------------------------------------------------------
-- mv_player_opening_stats
-- Aggregates opening performance stats per user, opening move, and color.
-- ---------------------------------------------------------------------------
CREATE MATERIALIZED VIEW IF NOT EXISTS mv_player_opening_stats AS
SELECT
  g."userId",
  ma.move                                                           AS "opening",
  ma.color                                                          AS "pieceColor",
  COUNT(DISTINCT g.id)                                              AS "games",
  COUNT(DISTINCT g.id) FILTER (
    WHERE (ma.color = 'WHITE' AND g.result = 'WHITE_WIN')
       OR (ma.color = 'BLACK' AND g.result = 'BLACK_WIN')
  )                                                                 AS "wins",
  SUM(ma."centipawnLoss")                                           AS "cpLossSum",
  COUNT(ma.id) FILTER (WHERE ma."centipawnLoss" IS NOT NULL)        AS "cpLossCount"
FROM games g
JOIN move_analyses ma ON ma."gameId" = g.id
  AND ma."moveNumber" = 1
WHERE g.status = 'COMPLETED'
GROUP BY g."userId", ma.move, ma.color;

-- Unique index required for REFRESH CONCURRENTLY
CREATE UNIQUE INDEX IF NOT EXISTS "mv_player_opening_stats_uid_move_color_idx"
  ON mv_player_opening_stats("userId", "opening", "pieceColor");

-- ---------------------------------------------------------------------------
-- Usage note:
-- To refresh views after data updates run:
--   REFRESH MATERIALIZED VIEW CONCURRENTLY mv_player_accuracy_summary;
--   REFRESH MATERIALIZED VIEW CONCURRENTLY mv_player_opening_stats;
-- This is handled automatically by materialized-view-service.ts.
-- ---------------------------------------------------------------------------
