/**
 * Enhanced Redis cache service with configurable TTLs, getOrSet helper,
 * pattern-based invalidation, and graceful Redis unavailability handling.
 */

import Redis from 'ioredis'
import { logger } from '@/utils/logger.js'

// ---------------------------------------------------------------------------
// TTL configuration per cache key type (seconds)
// ---------------------------------------------------------------------------

export const CACHE_TTLS = {
  summary: 300, // 5 minutes
  trends: 600, // 10 minutes
  openings: 900, // 15 minutes
  comparison: 300, // 5 minutes
} as const

export type CacheKeyType = keyof typeof CACHE_TTLS

// ---------------------------------------------------------------------------
// CacheService class
// ---------------------------------------------------------------------------

export class CacheService {
  constructor(private readonly redis: Redis) {}

  /**
   * Get a cached value by key. Returns null on miss or Redis error.
   */
  async get<T>(key: string): Promise<T | null> {
    try {
      const raw = await this.redis.get(key)
      return raw ? (JSON.parse(raw) as T) : null
    } catch (err) {
      logger.warn('Cache get failed', { key, error: (err as Error).message })
      return null
    }
  }

  /**
   * Set a cache value with a TTL in seconds.
   */
  async set(key: string, value: unknown, ttl: number): Promise<void> {
    try {
      await this.redis.setex(key, ttl, JSON.stringify(value))
    } catch (err) {
      logger.warn('Cache set failed', { key, error: (err as Error).message })
    }
  }

  /**
   * Get a cached value or compute and cache it.
   * Falls through to fetchFn on Redis unavailability.
   */
  async getOrSet<T>(
    key: string,
    fetchFn: () => Promise<T>,
    ttl: number
  ): Promise<T> {
    const cached = await this.get<T>(key)
    if (cached !== null) return cached

    const value = await fetchFn()
    await this.set(key, value, ttl)
    return value
  }

  /**
   * Delete specific keys.
   */
  async del(...keys: string[]): Promise<void> {
    if (keys.length === 0) return
    try {
      await this.redis.del(...keys)
    } catch (err) {
      logger.warn('Cache del failed', { keys, error: (err as Error).message })
    }
  }

  /**
   * Invalidate all cache keys matching a pattern.
   * Uses KEYS — acceptable for per-user scoped patterns.
   */
  async invalidatePattern(pattern: string): Promise<void> {
    try {
      const keys = await this.redis.keys(pattern)
      if (keys.length > 0) {
        await this.redis.del(...keys)
        logger.debug('Cache invalidated by pattern', {
          pattern,
          count: keys.length,
        })
      }
    } catch (err) {
      logger.warn('Cache invalidatePattern failed', {
        pattern,
        error: (err as Error).message,
      })
    }
  }

  /**
   * Invalidate all cached stats for a given userId.
   */
  async invalidateUserStats(userId: string): Promise<void> {
    const exactKeys = [`stats:summary:${userId}`, `stats:comparison:${userId}`]
    await this.del(...exactKeys)
    await Promise.all([
      this.invalidatePattern(`stats:trends:${userId}:*`),
      this.invalidatePattern(`stats:openings:${userId}:*`),
    ])
    logger.debug('Invalidated all stats cache for user', { userId })
  }
}

// ---------------------------------------------------------------------------
// Factory — create a CacheService from a Redis URL
// ---------------------------------------------------------------------------

export function createCacheService(redis: Redis): CacheService {
  return new CacheService(redis)
}
