import { Request, Response, NextFunction } from 'express'
import { randomUUID } from 'crypto'
import { logger } from '@/utils/logger.js'
import { metricsStore } from '@/utils/metrics-store.js'

/**
 * Attach a correlation ID to every request so log lines can be traced
 * across services.  The ID is also returned in the X-Correlation-Id header.
 */
export const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const correlationId =
    (req.headers['x-correlation-id'] as string | undefined) ?? randomUUID()

  // Expose on the request object so downstream handlers can read it
  ;(req as any).correlationId = correlationId
  res.setHeader('X-Correlation-Id', correlationId)

  const start = Date.now()

  res.on('finish', () => {
    const durationMs = Date.now() - start

    // Normalise path for route-level bucketing (strip UUIDs / numeric IDs)
    const normalisedPath =
      req.route?.path ?? req.path.replace(/\/[0-9a-f-]{8,}/gi, '/:id')

    metricsStore.recordRequest(
      req.method,
      normalisedPath,
      res.statusCode,
      durationMs
    )

    logger.info('Request completed', {
      service: 'http',
      correlationId,
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      durationMs,
    })
  })

  next()
}
