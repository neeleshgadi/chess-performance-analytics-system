import { Router, Request, Response } from 'express'
import Redis from 'ioredis'
import { config } from '@/config/index.js'
import { prisma } from '@/db.js'
import { metricsStore } from '@/utils/metrics-store.js'
import { serviceLoggers } from '@/utils/logger.js'
import { chesscomApi } from '@/services/chesscom-api.js'
import { stockfishEngine } from '@/services/stockfish-engine.js'

const router = Router()
const redis = new Redis(config.redis.url, {
  lazyConnect: true,
  enableOfflineQueue: false,
})
const log = serviceLoggers.monitoring

// GET /api/health
router.get('/health', async (_req: Request, res: Response) => {
  const checks: {
    database: { status: 'ok' | 'error'; latencyMs: number }
    redis: { status: 'ok' | 'error'; latencyMs: number }
    chesscomApi: { status: 'ok' | 'degraded' | 'error'; circuitState: string }
    stockfishEngine: { status: 'ok' | 'degraded' | 'error'; details: object }
  } = {
    database: { status: 'error', latencyMs: 0 },
    redis: { status: 'error', latencyMs: 0 },
    chesscomApi: { status: 'error', circuitState: 'UNKNOWN' },
    stockfishEngine: { status: 'error', details: {} },
  }

  // Check database
  const dbStart = Date.now()
  try {
    await prisma.$queryRaw`SELECT 1`
    checks.database = { status: 'ok', latencyMs: Date.now() - dbStart }
  } catch {
    checks.database = { status: 'error', latencyMs: Date.now() - dbStart }
  }

  // Check Redis
  const redisStart = Date.now()
  try {
    await redis.ping()
    checks.redis = { status: 'ok', latencyMs: Date.now() - redisStart }
  } catch {
    checks.redis = { status: 'error', latencyMs: Date.now() - redisStart }
  }

  // 8.2.3 – Chess.com API circuit breaker state (graceful degradation indicator)
  try {
    const cbStats = chesscomApi.instance.getCircuitBreakerStats()
    const circuitState = cbStats.state
    checks.chesscomApi = {
      status:
        circuitState === 'CLOSED'
          ? 'ok'
          : circuitState === 'HALF_OPEN'
            ? 'degraded'
            : 'error',
      circuitState,
    }
  } catch {
    checks.chesscomApi = { status: 'error', circuitState: 'UNKNOWN' }
  }

  // 8.2.3 – Stockfish engine health (graceful degradation indicator)
  try {
    const engineHealth = stockfishEngine.getHealthStatus()
    const engineStatus = engineHealth.circuitOpen
      ? 'error'
      : engineHealth.isReady
        ? 'ok'
        : 'degraded'
    checks.stockfishEngine = {
      status: engineStatus,
      details: engineHealth,
    }
  } catch {
    checks.stockfishEngine = { status: 'error', details: {} }
  }

  const criticalOk =
    checks.database.status === 'ok' && checks.redis.status === 'ok'
  const anyDegraded =
    checks.chesscomApi.status !== 'ok' || checks.stockfishEngine.status !== 'ok'
  const overallStatus = !criticalOk ? 'error' : anyDegraded ? 'degraded' : 'ok'
  const httpStatus = overallStatus === 'error' ? 503 : 200

  log.info('Health check completed', { overallStatus, checks })

  res.status(httpStatus).json({
    status: overallStatus,
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    uptime: process.uptime(),
    checks,
  })
})

// GET /api/metrics
router.get('/metrics', (_req: Request, res: Response) => {
  const mem = process.memoryUsage()
  const toMB = (bytes: number) => Math.round((bytes / 1024 / 1024) * 100) / 100

  const appMetrics = metricsStore.snapshot()

  res.json({
    timestamp: new Date().toISOString(),
    process: {
      memoryMB: {
        heapUsed: toMB(mem.heapUsed),
        heapTotal: toMB(mem.heapTotal),
        rss: toMB(mem.rss),
        external: toMB(mem.external),
      },
      uptime: process.uptime(),
      nodeVersion: process.version,
      platform: process.platform,
    },
    application: appMetrics,
  })
})

// GET /api/docs - raw OpenAPI JSON
router.get('/docs', (_req: Request, res: Response) => {
  // Dynamically import the JSON spec
  import('../docs/openapi.json', { assert: { type: 'json' } })
    .then(spec => res.json(spec.default))
    .catch(() => res.status(500).json({ error: 'Could not load API spec' }))
})

// GET /api/docs/ui - Swagger UI HTML page
router.get('/docs/ui', (_req: Request, res: Response) => {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Chess Analytics API Docs</title>
  <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
  <script>
    SwaggerUIBundle({
      url: '/api/docs',
      dom_id: '#swagger-ui',
      presets: [SwaggerUIBundle.presets.apis, SwaggerUIBundle.SwaggerUIStandalonePreset],
      layout: 'BaseLayout',
    })
  </script>
</body>
</html>`
  res.setHeader('Content-Type', 'text/html')
  res.send(html)
})

export { router as monitoringRouter }
