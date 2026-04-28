import winston from 'winston'
import { config } from '../config/index.js'

// ---------------------------------------------------------------------------
// Log format helpers
// ---------------------------------------------------------------------------

const jsonFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.errors({ stack: true }),
  winston.format.json()
)

const consoleFormat = winston.format.combine(
  winston.format.colorize(),
  winston.format.timestamp({ format: 'HH:mm:ss' }),
  winston.format.printf(
    ({ timestamp, level, message, service, correlationId, ...meta }) => {
      const svc = service ? `[${service}]` : ''
      const cid = correlationId ? ` (cid:${correlationId})` : ''
      const metaStr = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : ''
      return `${timestamp} ${level}${svc}${cid}: ${message}${metaStr}`
    }
  )
)

// ---------------------------------------------------------------------------
// Base logger — all services share this instance
// ---------------------------------------------------------------------------

export const logger = winston.createLogger({
  level: config.env === 'production' ? 'info' : 'debug',
  format: jsonFormat,
  defaultMeta: { service: 'chess-analytics-backend' },
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
  ],
})

if (config.env !== 'production') {
  logger.add(new winston.transports.Console({ format: consoleFormat }))
}

// ---------------------------------------------------------------------------
// createServiceLogger — returns a child logger bound to a specific service
// ---------------------------------------------------------------------------

/**
 * Create a child logger pre-tagged with a service name.
 * Optionally attach a correlation ID for request tracing.
 *
 * @example
 *   const log = createServiceLogger('cache-service')
 *   log.info('Cache hit', { key })
 */
export function createServiceLogger(
  serviceName: string,
  correlationId?: string
): winston.Logger {
  return logger.child({
    service: serviceName,
    ...(correlationId ? { correlationId } : {}),
  })
}

// ---------------------------------------------------------------------------
// Per-service loggers (singletons — no correlation ID at module level)
// ---------------------------------------------------------------------------

export const serviceLoggers = {
  analysisWorker: createServiceLogger('analysis-worker'),
  cacheService: createServiceLogger('cache-service'),
  chesscomApi: createServiceLogger('chesscom-api'),
  stockfishEngine: createServiceLogger('stockfish-engine'),
  queue: createServiceLogger('queue'),
  pgnParser: createServiceLogger('pgn-parser'),
  statsAggregator: createServiceLogger('stats-aggregator'),
  statsCalculator: createServiceLogger('stats-calculator'),
  monitoring: createServiceLogger('monitoring'),
  auditTrail: createServiceLogger('audit-trail'),
} as const
