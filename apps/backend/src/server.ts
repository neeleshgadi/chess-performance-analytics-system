import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import rateLimit from 'express-rate-limit'
import { config } from './config/index.js'
import { logger } from './utils/logger.js'
import { errorHandler } from './middleware/errorHandler.js'
import { requestLogger } from './middleware/requestLogger.js'
import { analysisLimiter } from './middleware/validation.js'
import { apiRoutes } from './routes/index.js'
import { startAnalysisWorker, analysisEvents } from './services/analysis-worker.js'

const app = express()

// SSE Analysis Progress endpoint
app.get('/api/analysis/progress', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection', 'keep-alive')
  res.flushHeaders()

  const onProgress = (data: any) => {
    res.write(`data: ${JSON.stringify(data)}\n\n`)
  }

  analysisEvents.on('progress', onProgress)

  req.on('close', () => {
    analysisEvents.off('progress', onProgress)
  })
})

// ---------------------------------------------------------------------------
// 8.1.3 XSS protection + security headers via Helmet
// Helmet sets: X-XSS-Protection, X-Content-Type-Options, X-Frame-Options,
// Content-Security-Policy, Strict-Transport-Security, and more.
// ---------------------------------------------------------------------------
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:'],
        connectSrc: ["'self'"],
        fontSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameSrc: ["'none'"],
      },
    },
    // Prevent MIME-type sniffing (XSS vector)
    noSniff: true,
    // Deny framing (clickjacking)
    frameguard: { action: 'deny' },
    // Enable browser XSS filter
    xssFilter: true,
  })
)

app.use(
  cors({
    origin: config.cors.origin,
    credentials: true,
  })
)

// ---------------------------------------------------------------------------
// 8.1.4 Rate limiting to prevent abuse
// Global limiter: 100 req / 15 min per IP across all /api routes.
// Stricter limiter on write/analysis endpoints: 20 req / 15 min per IP.
// ---------------------------------------------------------------------------
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: config.env === 'development' ? 2000 : 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: {
      message: 'Too many requests from this IP, please try again later.',
    },
  },
})

app.use('/api', globalLimiter)

// Re-export for backward compatibility
export { analysisLimiter }

// Body parsing middleware
app.use(compression())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// Request logging and metrics tracking
app.use(requestLogger)

// Health check endpoint
app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version || '1.0.0',
  })
})

// API routes
app.use('/api', apiRoutes)

// Error handling
app.use(errorHandler)

// 404 handler
app.use('*', (_req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

const server =
  config.env !== 'test'
    ? app.listen(config.port, '127.0.0.1', () => {
        logger.info(`Server running on port ${config.port}`)
        logger.info(`Environment: ${config.env}`)
        startAnalysisWorker()
      })
    : null

// ---------------------------------------------------------------------------
// 8.2.1 Global error handlers — skipped in test environment to avoid
// interfering with Vitest's process management
// ---------------------------------------------------------------------------
if (config.env !== 'test') {
  process.on('uncaughtException', (error: Error) => {
    logger.error('Uncaught exception – shutting down', {
      error: error.message,
      stack: error.stack,
    })
    server?.close(() => {
      process.exit(1)
    })
    setTimeout(() => process.exit(1), 5000).unref()
  })

  process.on('unhandledRejection', (reason: unknown) => {
    const message = reason instanceof Error ? reason.message : String(reason)
    const stack = reason instanceof Error ? reason.stack : undefined
    logger.error('Unhandled promise rejection', { reason: message, stack })
  })

  process.on('SIGTERM', () => {
    logger.info('SIGTERM received, shutting down gracefully')
    server?.close(() => {
      logger.info('Process terminated')
      process.exit(0)
    })
  })

  process.on('SIGINT', () => {
    logger.info('SIGINT received, shutting down gracefully')
    server?.close(() => {
      logger.info('Process terminated')
      process.exit(0)
    })
  })
}

export default app
