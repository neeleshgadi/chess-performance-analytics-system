# Database Performance Optimization Guide

This guide covers database performance optimization strategies for the Chess Performance Analytics system.

## Index Strategy

### Primary Indexes (Already Implemented)

#### Games Table

- `userId` - User-specific game queries
- `date` - Chronological game ordering
- `timeControl` - Filtering by game type
- `status` - Analysis workflow queries

#### Move Analyses Table

- `gameId` - Move-specific queries
- `classification` - Error analysis queries

#### Player Statistics Table

- `userId` - User-specific statistics
- `userId_timeControl` - Unique constraint and lookup

### Performance Indexes (Added)

#### Composite Indexes for Common Query Patterns

```sql
-- Games by user with date ordering (most common query)
CREATE INDEX "games_user_date_idx" ON "games"("userId", "date" DESC);

-- Games by user and time control (filtering)
CREATE INDEX "games_user_timecontrol_idx" ON "games"("userId", "timeControl");

-- Games by user and analysis status (workflow queries)
CREATE INDEX "games_user_status_idx" ON "games"("userId", "status");

-- Move analysis with move ordering
CREATE INDEX "move_analyses_game_move_idx" ON "move_analyses"("gameId", "moveNumber");
```

#### Partial Indexes for Filtered Queries

```sql
-- Only completed games (most analysis queries)
CREATE INDEX "games_completed_user_date_idx" ON "games"("userId", "date" DESC)
WHERE "status" = 'COMPLETED';

-- Pending analysis jobs (background processing)
CREATE INDEX "games_pending_analysis_idx" ON "games"("createdAt")
WHERE "status" = 'PENDING';
```

#### Statistical Analysis Indexes

```sql
-- Move classification filtering
CREATE INDEX "move_analyses_blunders_idx" ON "move_analyses"("gameId")
WHERE "classification" = 'BLUNDER';
```

## Query Optimization Patterns

### 1. User Game History

```typescript
// Optimized query using composite index
const games = await prisma.game.findMany({
  where: {
    userId: userId,
    status: 'COMPLETED',
  },
  orderBy: { date: 'desc' },
  take: 50,
})
// Uses: games_completed_user_date_idx
```

### 2. Move Analysis Aggregation

```typescript
// Efficient move classification counting
const moveStats = await prisma.moveAnalysis.groupBy({
  by: ['classification'],
  where: { gameId: gameId },
  _count: { classification: true },
})
// Uses: move_analyses_game_classification_idx
```

### 3. Performance Trends

```typescript
// Time-series analysis with proper indexing
const trends = await prisma.game.findMany({
  where: {
    userId: userId,
    timeControl: 'blitz',
    status: 'COMPLETED',
  },
  orderBy: { date: 'desc' },
  take: 100,
})
// Uses: games_user_timecontrol_idx + games_completed_user_date_idx
```

## Performance Monitoring

### 1. Index Usage Analysis

```bash
npm run db:analyze indexes
```

### 2. Table Statistics

```bash
npm run db:analyze tables
```

### 3. Full Performance Report

```bash
npm run db:analyze
```

## Optimization Strategies

### 1. Query-Level Optimizations

#### Use Appropriate Limits

```typescript
// Good: Limit results for pagination
const games = await prisma.game.findMany({
  take: 20,
  skip: offset,
})

// Bad: Loading all data
const games = await prisma.game.findMany()
```

#### Select Only Required Fields

```typescript
// Good: Select specific fields
const games = await prisma.game.findMany({
  select: {
    id: true,
    white: true,
    black: true,
    result: true,
    date: true,
  },
})

// Bad: Loading all fields including large PGN
const games = await prisma.game.findMany()
```

#### Use Efficient Aggregations

```typescript
// Good: Database-level aggregation
const stats = await prisma.moveAnalysis.aggregate({
  where: { gameId: gameId },
  _avg: { centipawnLoss: true },
  _count: { classification: true },
})

// Bad: Application-level aggregation
const moves = await prisma.moveAnalysis.findMany({ where: { gameId } })
const avgLoss =
  moves.reduce((sum, move) => sum + move.centipawnLoss, 0) / moves.length
```

### 2. Connection Management

#### Connection Pooling

```typescript
// Configure connection pool in Prisma
const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL + '?connection_limit=20&pool_timeout=20',
    },
  },
})
```

#### Connection Lifecycle

```typescript
// Proper connection cleanup
process.on('beforeExit', async () => {
  await prisma.$disconnect()
})
```

### 3. Caching Strategies

#### Application-Level Caching

```typescript
// Cache frequently accessed statistics
const cacheKey = `user_stats_${userId}_${timeControl}`
let stats = await redis.get(cacheKey)

if (!stats) {
  stats = await prisma.playerStatistics.findUnique({
    where: { userId_timeControl: { userId, timeControl } },
  })
  await redis.setex(cacheKey, 3600, JSON.stringify(stats)) // 1 hour cache
}
```

#### Database-Level Caching

```sql
-- Materialized views for complex aggregations
CREATE MATERIALIZED VIEW user_performance_summary AS
SELECT
  u.id,
  u.username,
  COUNT(g.id) as total_games,
  AVG(ps.averageAccuracy) as overall_accuracy
FROM users u
LEFT JOIN games g ON u.id = g.userId
LEFT JOIN player_statistics ps ON u.id = ps.userId
GROUP BY u.id, u.username;

-- Refresh periodically
REFRESH MATERIALIZED VIEW user_performance_summary;
```

## Database Maintenance

### 1. Regular Maintenance Tasks

#### Vacuum and Analyze

```sql
-- Schedule regular maintenance
VACUUM ANALYZE games;
VACUUM ANALYZE move_analyses;
VACUUM ANALYZE player_statistics;
```

#### Index Maintenance

```sql
-- Rebuild indexes if needed
REINDEX INDEX CONCURRENTLY games_user_date_idx;
```

### 2. Monitoring Queries

#### Slow Query Identification

```sql
-- Enable slow query logging
ALTER SYSTEM SET log_min_duration_statement = 1000; -- Log queries > 1s
SELECT pg_reload_conf();
```

#### Index Usage Monitoring

```sql
-- Check index usage
SELECT
  schemaname,
  tablename,
  indexname,
  idx_scan,
  idx_tup_read
FROM pg_stat_user_indexes
ORDER BY idx_scan DESC;
```

## Scaling Considerations

### 1. Read Replicas

- Use read replicas for analytical queries
- Route heavy reporting to replica databases
- Implement read/write splitting in application

### 2. Partitioning

```sql
-- Partition games table by date for large datasets
CREATE TABLE games_2024_01 PARTITION OF games
FOR VALUES FROM ('2024-01-01') TO ('2024-02-01');
```

### 3. Archiving Strategy

- Archive old games to separate tables
- Implement data retention policies
- Use cold storage for historical data

## Performance Benchmarks

### Target Performance Metrics

- User game list: < 100ms
- Game analysis retrieval: < 200ms
- Statistical aggregations: < 500ms
- Complex analytical queries: < 2s

### Load Testing

```bash
# Use tools like pgbench for database load testing
pgbench -c 10 -j 2 -t 1000 chess_analytics
```

## Troubleshooting

### Common Performance Issues

1. **Missing Indexes**: Use EXPLAIN ANALYZE to identify sequential scans
2. **Inefficient Queries**: Check for N+1 problems and unnecessary JOINs
3. **Connection Pool Exhaustion**: Monitor connection usage
4. **Lock Contention**: Identify long-running transactions

### Diagnostic Queries

```sql
-- Find slow queries
SELECT query, mean_time, calls
FROM pg_stat_statements
ORDER BY mean_time DESC
LIMIT 10;

-- Check for blocking queries
SELECT * FROM pg_stat_activity
WHERE state = 'active' AND waiting = true;
```

This optimization guide should be regularly updated based on actual usage patterns and performance monitoring results.
