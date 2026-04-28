/**
 * Audit trail utility — Requirement 8.4
 *
 * Records sensitive operations (analysis initiation, data access) without
 * logging raw usernames or other PII.  Usernames are hashed with a one-way
 * function before being written to the audit log so the entry is traceable
 * for debugging but cannot be used to identify the user directly.
 */

import { createHmac } from 'crypto'
import { serviceLoggers } from './logger.js'
import { config } from '@/config/index.js'

const log = serviceLoggers.auditTrail

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * One-way HMAC of a username for audit log entries.
 * Uses HMAC-SHA256 with the server secret, truncated to 16 hex chars.
 */
function hashUsername(username: string): string {
  return createHmac('sha256', config.jwt.secret)
    .update(username.toLowerCase())
    .digest('hex')
    .slice(0, 16)
}

// ---------------------------------------------------------------------------
// Audit event types
// ---------------------------------------------------------------------------

export type AuditAction =
  | 'ANALYSIS_INITIATED'
  | 'GAME_DATA_ACCESSED'
  | 'STATS_ACCESSED'
  | 'BATCH_ANALYSIS_QUEUED'
  | 'USER_STATUS_CHECKED'

export interface AuditContext {
  /** Internal user ID (UUID — not PII). */
  userId?: string
  /** Raw username — will be hashed before logging. */
  username?: string
  /** Correlation ID from the HTTP request. */
  correlationId?: string
  /** Additional non-PII metadata. */
  meta?: Record<string, unknown>
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Write a structured audit log entry for a sensitive operation.
 *
 * @example
 *   auditLog('ANALYSIS_INITIATED', { userId: user.id, username, correlationId, meta: { gamesQueued } })
 */
export function auditLog(action: AuditAction, ctx: AuditContext = {}): void {
  const { userId, username, correlationId, meta } = ctx

  log.info('AUDIT', {
    action,
    userId: userId ?? null,
    // Hash the username so PII is never written to the log
    usernameHash: username ? hashUsername(username) : null,
    correlationId: correlationId ?? null,
    timestamp: new Date().toISOString(),
    ...meta,
  })
}
