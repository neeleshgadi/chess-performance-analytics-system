/**
 * In-memory metrics store for application performance monitoring.
 *
 * Tracks:
 *  - HTTP request counts, error counts, and response time distribution
 *  - Engine analysis times (min / max / total / count)
 *  - Queue depth snapshots
 *  - Cache hit/miss counters
 *
 * NOTE: This store is LOCAL to the current Node.js process. In a multi-process
 * or cluster environment (e.g., using PM2, Docker Swarm, or K8s), entries from
 * different instances will NOT be aggregated here. This is intended for
 * per-instance health monitoring.
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface TimingStats {
  count: number
  totalMs: number
  minMs: number
  maxMs: number
}

function emptyTimingStats(): TimingStats {
  return { count: 0, totalMs: 0, minMs: Infinity, maxMs: 0 }
}

function recordTiming(stats: TimingStats, durationMs: number): void {
  stats.count++
  stats.totalMs += durationMs
  if (durationMs < stats.minMs) stats.minMs = durationMs
  if (durationMs > stats.maxMs) stats.maxMs = durationMs
}

function avgMs(stats: TimingStats): number {
  return stats.count > 0
    ? Math.round((stats.totalMs / stats.count) * 100) / 100
    : 0
}

// ---------------------------------------------------------------------------
// Metrics store
// ---------------------------------------------------------------------------

export const metricsStore = {
  // HTTP layer
  totalRequests: 0,
  totalErrors: 0,
  totalResponseTimeMs: 0,

  // Per-route response time buckets (keyed by "METHOD /path")
  routeTimings: new Map<string, TimingStats>(),

  // Engine analysis performance
  engineAnalysis: emptyTimingStats(),

  // Queue depth (updated by queue service)
  queueDepth: 0,
  queueProcessed: 0,
  queueFailed: 0,

  // Cache performance
  cacheHits: 0,
  cacheMisses: 0,

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------

  /** Record an HTTP request completion. */
  recordRequest(
    method: string,
    path: string,
    statusCode: number,
    durationMs: number
  ): void {
    metricsStore.totalRequests++
    metricsStore.totalResponseTimeMs += durationMs

    if (statusCode >= 500) {
      metricsStore.totalErrors++
    }

    const key = `${method} ${path}`
    if (!metricsStore.routeTimings.has(key)) {
      metricsStore.routeTimings.set(key, emptyTimingStats())
    }
    recordTiming(metricsStore.routeTimings.get(key)!, durationMs)
  },

  /** Record a Stockfish engine analysis duration. */
  recordEngineAnalysis(durationMs: number): void {
    recordTiming(metricsStore.engineAnalysis, durationMs)
  },

  /** Update the current queue depth. */
  setQueueDepth(depth: number): void {
    metricsStore.queueDepth = depth
  },

  /** Record a completed queue job. */
  recordQueueJobCompleted(): void {
    metricsStore.queueProcessed++
  },

  /** Record a failed queue job. */
  recordQueueJobFailed(): void {
    metricsStore.queueFailed++
  },

  /** Record a cache hit. */
  recordCacheHit(): void {
    metricsStore.cacheHits++
  },

  /** Record a cache miss. */
  recordCacheMiss(): void {
    metricsStore.cacheMisses++
  },

  // ---------------------------------------------------------------------------
  // Snapshot for /api/metrics endpoint
  // ---------------------------------------------------------------------------

  /** Return a plain-object snapshot suitable for JSON serialisation. */
  snapshot() {
    const { totalRequests, totalErrors, totalResponseTimeMs } = metricsStore
    const avgResponseTimeMs =
      totalRequests > 0
        ? Math.round((totalResponseTimeMs / totalRequests) * 100) / 100
        : 0

    const topRoutes: Record<
      string,
      { count: number; avgMs: number; minMs: number; maxMs: number }
    > = {}
    for (const [route, stats] of metricsStore.routeTimings.entries()) {
      topRoutes[route] = {
        count: stats.count,
        avgMs: avgMs(stats),
        minMs: stats.minMs === Infinity ? 0 : stats.minMs,
        maxMs: stats.maxMs,
      }
    }

    const eng = metricsStore.engineAnalysis
    const cacheTotal = metricsStore.cacheHits + metricsStore.cacheMisses
    const cacheHitRate =
      cacheTotal > 0
        ? Math.round((metricsStore.cacheHits / cacheTotal) * 10000) / 100
        : null

    return {
      http: {
        totalRequests,
        totalErrors,
        errorRate:
          totalRequests > 0
            ? Math.round((totalErrors / totalRequests) * 10000) / 100
            : 0,
        avgResponseTimeMs,
        topRoutes,
      },
      engine: {
        analysisCount: eng.count,
        avgAnalysisMs: avgMs(eng),
        minAnalysisMs: eng.minMs === Infinity ? 0 : eng.minMs,
        maxAnalysisMs: eng.maxMs,
      },
      queue: {
        depth: metricsStore.queueDepth,
        processed: metricsStore.queueProcessed,
        failed: metricsStore.queueFailed,
      },
      cache: {
        hits: metricsStore.cacheHits,
        misses: metricsStore.cacheMisses,
        hitRatePct: cacheHitRate,
      },
    }
  },
}
