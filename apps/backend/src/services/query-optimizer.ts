/**
 * Optimized database query functions for analytical workloads.
 * Pushes aggregation work to the database instead of loading all data into memory.
 */

import { PrismaClient, Prisma } from '@prisma/client'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface SummaryAggregateRow {
  timeControl: string
  totalGames: bigint
  wins: bigint
  cpLossSum: number | null
  cpLossCount: bigint
  brilliant: bigint
  great: bigint
  best: bigint
  book: bigint
  miss: bigint
  excellent: bigint
  good: bigint
  inaccuracies: bigint
  mistakes: bigint
  blunders: bigint
  classifiedMoves: bigint
}

export interface TrendRow {
  periodKey: string
  games: bigint
  wins: bigint
  cpLossSum: number | null
  cpLossCount: bigint
}

export interface OpeningRow {
  opening: string
  color: string
  games: bigint
  wins: bigint
  cpLossSum: number | null
  cpLossCount: bigint
}

// ---------------------------------------------------------------------------
// 5.3.1 — Summary aggregation query
// ---------------------------------------------------------------------------

/**
 * Aggregate per-timeControl stats for a user directly in the database.
 * Returns centipawn loss sums, move counts, and classification counts.
 */
export async function querySummaryAggregate(
  prisma: PrismaClient,
  userId: string
): Promise<SummaryAggregateRow[]> {
  const rows = await prisma.$queryRaw<SummaryAggregateRow[]>(Prisma.sql`
    WITH u AS (SELECT username FROM users WHERE id = ${userId})
    SELECT
      g."timeControl"                                                AS "timeControl",
      COUNT(DISTINCT g.id)                                           AS "totalGames",
      COUNT(DISTINCT g.id) FILTER (
        WHERE (LOWER(g.white) = LOWER((SELECT username FROM u))
               AND g.result = 'WHITE_WIN')
           OR (LOWER(g.black) = LOWER((SELECT username FROM u))
               AND g.result = 'BLACK_WIN')
      )                                                              AS "wins",
      SUM(ma."centipawnLoss")                                        AS "cpLossSum",
      COUNT(ma.id) FILTER (WHERE ma."centipawnLoss" IS NOT NULL)     AS "cpLossCount",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'BRILLIANT')   AS "brilliant",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'GREAT')       AS "great",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'BEST')        AS "best",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'BOOK')        AS "book",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'MISS')        AS "miss",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'EXCELLENT')   AS "excellent",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'GOOD')        AS "good",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'INACCURACY')  AS "inaccuracies",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'MISTAKE')     AS "mistakes",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'BLUNDER')     AS "blunders",
      COUNT(ma.id) FILTER (WHERE ma.classification IS NOT NULL)     AS "classifiedMoves"
    FROM games g
    LEFT JOIN move_analyses ma ON ma."gameId" = g.id
    WHERE g."userId" = ${userId}
      AND g.status = 'COMPLETED'
    GROUP BY g."timeControl"
  `)
  return rows
}

// ---------------------------------------------------------------------------
// 5.3.1 — Trends aggregation query
// ---------------------------------------------------------------------------

/**
 * Aggregate trend data grouped by time period directly in the database.
 */
export async function queryTrendsAggregate(
  prisma: PrismaClient,
  userId: string,
  period: 'week' | 'month' | 'year',
  timeControl?: string
): Promise<TrendRow[]> {
  // Use raw SQL fragments for the truncation unit — must NOT be a bind param
  // or PostgreSQL rejects it in GROUP BY / ORDER BY context (error 42803).
  const truncSql =
    period === 'week'
      ? Prisma.sql`DATE_TRUNC('week', g.date)`
      : period === 'month'
        ? Prisma.sql`DATE_TRUNC('month', g.date)`
        : Prisma.sql`DATE_TRUNC('year', g.date)`

  const formatStr =
    period === 'year' ? 'YYYY' : period === 'month' ? 'YYYY-MM' : 'IYYY-"W"IW'

  const timeControlFilter = timeControl
    ? Prisma.sql`AND g."timeControl" = ${timeControl}`
    : Prisma.sql``

  const rows = await prisma.$queryRaw<
    {
      periodKey: string
      games: bigint
      wins: bigint
      cpLossSum: number | null
      cpLossCount: bigint
    }[]
  >(Prisma.sql`
    WITH u AS (SELECT username FROM users WHERE id = ${userId})
    SELECT
      TO_CHAR(${truncSql}, ${formatStr})                             AS "periodKey",
      COUNT(DISTINCT g.id)                                           AS "games",
      COUNT(DISTINCT g.id) FILTER (
        WHERE (LOWER(g.white) = LOWER((SELECT username FROM u))
               AND g.result = 'WHITE_WIN')
           OR (LOWER(g.black) = LOWER((SELECT username FROM u))
               AND g.result = 'BLACK_WIN')
      )                                                              AS "wins",
      SUM(ma."centipawnLoss")                                        AS "cpLossSum",
      COUNT(ma.id) FILTER (WHERE ma."centipawnLoss" IS NOT NULL)     AS "cpLossCount"
    FROM games g
    LEFT JOIN move_analyses ma ON ma."gameId" = g.id
    WHERE g."userId" = ${userId}
      AND g.status = 'COMPLETED'
      ${timeControlFilter}
    GROUP BY ${truncSql}
    ORDER BY ${truncSql} ASC
  `)
  return rows
}

// ---------------------------------------------------------------------------
// 5.3.1 — Openings aggregation query
// ---------------------------------------------------------------------------

/**
 * Aggregate opening performance stats directly in the database.
 */
export async function queryOpeningsAggregate(
  prisma: PrismaClient,
  userId: string,
  colorFilter?: string,
  timeControl?: string,
  limit = 10
): Promise<OpeningRow[]> {
  const colorCondition =
    colorFilter === 'white'
      ? Prisma.sql`AND LOWER(g.white) = LOWER((SELECT username FROM users WHERE id = ${userId}))`
      : colorFilter === 'black'
        ? Prisma.sql`AND LOWER(g.black) = LOWER((SELECT username FROM users WHERE id = ${userId}))`
        : Prisma.sql``

  const timeControlCondition = timeControl
    ? Prisma.sql`AND g."timeControl" = ${timeControl}`
    : Prisma.sql``

  const rows = await prisma.$queryRaw<OpeningRow[]>(Prisma.sql`
    WITH u AS (SELECT username FROM users WHERE id = ${userId})
    SELECT
      ma.move                                                        AS "opening",
      CASE
        WHEN LOWER(g.white) = LOWER((SELECT username FROM u))
        THEN 'white'
        ELSE 'black'
      END                                                            AS "color",
      COUNT(DISTINCT g.id)                                           AS "games",
      COUNT(DISTINCT g.id) FILTER (
        WHERE (LOWER(g.white) = LOWER((SELECT username FROM u))
               AND g.result = 'WHITE_WIN')
           OR (LOWER(g.black) = LOWER((SELECT username FROM u))
               AND g.result = 'BLACK_WIN')
      )                                                              AS "wins",
      SUM(ma."centipawnLoss")                                        AS "cpLossSum",
      COUNT(ma.id) FILTER (WHERE ma."centipawnLoss" IS NOT NULL)     AS "cpLossCount"
    FROM games g
    JOIN move_analyses ma ON ma."gameId" = g.id
      AND ma."moveNumber" = 1
      AND (
        (LOWER(g.white) = LOWER((SELECT username FROM u)) AND ma.color = 'WHITE')
        OR
        (LOWER(g.black) = LOWER((SELECT username FROM u)) AND ma.color = 'BLACK')
      )
    WHERE g."userId" = ${userId}
      AND g.status = 'COMPLETED'
      ${colorCondition}
      ${timeControlCondition}
    GROUP BY ma.move, CASE
        WHEN LOWER(g.white) = LOWER((SELECT username FROM u))
        THEN 'white'
        ELSE 'black'
      END
    ORDER BY COUNT(DISTINCT g.id) DESC
    LIMIT ${limit}
  `)
  return rows
}
