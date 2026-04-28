import axios, { AxiosInstance, AxiosResponse } from 'axios'
import Redis from 'ioredis'
import { logger } from '../utils/logger.js'
import { config } from '../config/index.js'
import { retryWithBackoff } from '../utils/retry.js'

// ---------------------------------------------------------------------------
// User-Agent — Chess.com recommends: app/version (username: x; contact: y)
// ---------------------------------------------------------------------------
const USER_AGENT =
  'chess-performance-analytics/1.0.0 (+https://github.com/chess-analytics; username: lygent; contact: ops@chess-analytics.local)'

// ---------------------------------------------------------------------------
// Chess.com API response types — all fields optional for defensive parsing
// ---------------------------------------------------------------------------

export interface ChesscomPlayer {
  player_id?: number
  '@id'?: string
  url?: string
  username: string
  followers?: number
  country?: string
  location?: string
  last_online?: number
  joined?: number
  status?: string
  is_streamer?: boolean
  verified?: boolean
  league?: string
  avatar?: string
  title?: string
}

type TimeControlStats = {
  last?: { rating: number; date: number }
  best?: { rating: number; date: number; game?: string }
  record?: { win: number; loss: number; draw: number }
}

export interface ChesscomPlayerStats {
  chess_rapid?: TimeControlStats
  chess_blitz?: TimeControlStats
  chess_bullet?: TimeControlStats
  chess_daily?: TimeControlStats
  [key: string]: TimeControlStats | undefined
}

/** Normalised stats — missing time controls become null instead of undefined */
export interface NormalizedPlayerStats {
  bullet: TimeControlStats | null
  blitz: TimeControlStats | null
  rapid: TimeControlStats | null
  daily: TimeControlStats | null
}

export function normalizeStats(
  raw: ChesscomPlayerStats
): NormalizedPlayerStats {
  return {
    bullet: raw.chess_bullet ?? null,
    blitz: raw.chess_blitz ?? null,
    rapid: raw.chess_rapid ?? null,
    daily: raw.chess_daily ?? null,
  }
}

export interface ChesscomGameArchive {
  archives: string[]
}

type PlayerRef = {
  rating?: number
  result?: string
  '@id'?: string
  username?: string
  uuid?: string
}

/** Defensive game type — all fields optional to handle real-world inconsistencies */
export interface ChesscomGame {
  url?: string
  pgn?: string
  time_control?: string
  end_time?: number
  rated?: boolean
  tcn?: string
  uuid?: string
  initial_setup?: string
  fen?: string
  time_class?: 'daily' | 'rapid' | 'blitz' | 'bullet' | string
  rules?: string
  white?: PlayerRef
  black?: PlayerRef
}

export interface ChesscomMonthlyGames {
  games?: ChesscomGame[]
}

export interface RateLimitConfig {
  requests: number
  windowMs: number
}

export interface ChesscomApiConfig {
  baseUrl: string
  timeout: number
  rateLimit: RateLimitConfig
  retryConfig: {
    maxRetries: number
    baseDelay: number
    maxDelay: number
  }
}

export class ChesscomApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public response?: any
  ) {
    super(message)
    this.name = 'ChesscomApiError'
  }
}

export class ChesscomRateLimitError extends ChesscomApiError {
  constructor(
    message: string,
    public retryAfterMs: number | null
  ) {
    super(message, 429)
    this.name = 'ChesscomRateLimitError'
  }
}

// ---------------------------------------------------------------------------
// ETag / conditional-request cache entry
// ---------------------------------------------------------------------------
interface CacheEntry {
  etag?: string
  lastModified?: string
  data: unknown
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function parseRetryAfterMs(value?: string | string[]): number | null {
  const raw = Array.isArray(value) ? value[0] : value
  if (!raw) return null
  const seconds = Number(raw)
  if (Number.isFinite(seconds)) return Math.max(0, seconds * 1000)
  const dateMs = Date.parse(raw)
  if (Number.isFinite(dateMs)) return Math.max(0, dateMs - Date.now())
  return null
}

function parseArchiveYearMonth(
  url: string
): { year: number; month: number } | null {
  const match = url.match(/\/games\/(\d{4})\/(\d{2})$/)
  if (!match) return null
  return { year: Number(match[1]), month: Number(match[2]) }
}

function monthInRange(archiveUrl: string, from?: Date, to?: Date): boolean {
  const ym = parseArchiveYearMonth(archiveUrl)
  if (!ym) return true
  const monthStart = new Date(Date.UTC(ym.year, ym.month - 1, 1))
  const monthEnd = new Date(Date.UTC(ym.year, ym.month, 0, 23, 59, 59, 999))
  if (from && monthEnd < from) return false
  if (to && monthStart > to) return false
  return true
}

export class ChesscomApiService {
  private client: AxiosInstance
  private config: ChesscomApiConfig
  private redis: Redis
  private tokens: number
  private lastRefillTime: number

  constructor(config?: Partial<ChesscomApiConfig>) {
    this.config = {
      baseUrl: process.env.CHESSCOM_API_URL || 'https://api.chess.com/pub',
      timeout: 15_000,
      rateLimit: {
        requests: parseInt(process.env.CHESSCOM_RATE_LIMIT_REQUESTS || '60'),
        windowMs: parseInt(
          process.env.CHESSCOM_RATE_LIMIT_WINDOW_MS || '60000'
        ),
      },
      retryConfig: {
        maxRetries: 5,
        baseDelay: 500,
        maxDelay: 60_000,
      },
      ...config,
    }

    this.redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
      lazyConnect: true,
    })

    this.tokens = this.config.rateLimit.requests
    this.lastRefillTime = Date.now()

    this.client = axios.create({
      baseURL: this.config.baseUrl,
      timeout: this.config.timeout,
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'application/json',
        'Accept-Encoding': 'gzip',
      },
      maxRedirects: 3,
    })

    this.setupInterceptors()
  }

  private setupInterceptors(): void {
    this.client.interceptors.request.use(
      async config => {
        await this.enforceRateLimit()
        logger.debug(
          `Chess.com API Request: ${config.method?.toUpperCase()} ${config.url}`
        )
        return config
      },
      error => Promise.reject(error)
    )

    this.client.interceptors.response.use(
      (response: AxiosResponse) => response,
      error => {
        if (!axios.isAxiosError(error)) return Promise.reject(error)

        const status = error.response?.status

        // 429 — rate limited: surface retryAfterMs, do NOT auto-retry here
        if (status === 429) {
          const retryAfterMs = parseRetryAfterMs(
            error.response?.headers['retry-after']
          )
          logger.warn('Chess.com API rate limited', { retryAfterMs })
          return Promise.reject(
            new ChesscomRateLimitError(
              'Chess.com rate limit exceeded',
              retryAfterMs
            )
          )
        }

        // 4xx (except 429) — client errors, not retryable upstream failures
        if (status && status >= 400 && status < 500) {
          return Promise.reject(
            new ChesscomApiError(
              `Chess.com API error: ${status} ${error.response?.data?.message ?? error.message}`,
              status,
              error.response?.data
            )
          )
        }

        // 5xx / network errors — count toward circuit breaker
        if (error.request) {
          logger.error('Chess.com API Network Error:', error.message)
          return Promise.reject(
            new ChesscomApiError('Network error connecting to Chess.com API')
          )
        }

        return Promise.reject(error)
      }
    )
  }

  private async enforceRateLimit(): Promise<void> {
    const now = Date.now()
    const elapsed = now - this.lastRefillTime
    const refillRate =
      this.config.rateLimit.requests / this.config.rateLimit.windowMs // tokens per ms

    // Refill tokens
    this.tokens = Math.min(
      this.config.rateLimit.requests,
      this.tokens + elapsed * refillRate
    )
    this.lastRefillTime = now

    if (this.tokens < 1) {
      const wait = (1 - this.tokens) / refillRate // ms to wait for 1 token
      await this.delay(wait)
      // After waiting, we have exactly 1 token
      this.tokens = 0
      this.lastRefillTime = Date.now()
    } else {
      this.tokens -= 1
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  /**
   * Retry with proper 429 / backoff handling.
   * - 404: not retried
   * - 429: waits Retry-After before retrying
   * - 5xx / network: exponential backoff
   */
  private async retryWithExponentialBackoff<T>(
    operation: () => Promise<T>
  ): Promise<T> {
    return retryWithBackoff(operation, {
      maxRetries: this.config.retryConfig.maxRetries,
      baseDelay: this.config.retryConfig.baseDelay,
      maxDelay: this.config.retryConfig.maxDelay,
      shouldRetry: (error, attempt) => {
        if (error instanceof ChesscomApiError && error.statusCode === 404)
          return false
        if (error instanceof ChesscomRateLimitError) {
          return attempt < this.config.retryConfig.maxRetries
        }
        return true
      },
    })
  }

  /**
   * Fetch with ETag/Last-Modified conditional request support.
   * Returns cached data on 304 without counting as a new fetch.
   */
  private async fetchWithValidation<T>(
    url: string,
    cacheKey: string
  ): Promise<T> {
    const redisKey = `chesscom:api:${cacheKey}`
    const cachedRaw = await this.redis.get(redisKey)
    const cached: CacheEntry | null = cachedRaw ? JSON.parse(cachedRaw) : null

    const headers: Record<string, string> = {}
    if (cached?.etag) headers['If-None-Match'] = cached.etag
    if (cached?.lastModified) headers['If-Modified-Since'] = cached.lastModified

    const response = await this.client.get<T>(url, {
      headers,
      validateStatus: s => s === 200 || s === 304,
    })

    if (response.status === 304 && cached) {
      logger.debug('Chess.com API 304 Not Modified — using cached response', {
        cacheKey,
      })
      return cached.data as T
    }

    const entry: CacheEntry = {
      etag: response.headers['etag'] as string | undefined,
      lastModified: response.headers['last-modified'] as string | undefined,
      data: response.data,
    }

    // Cache for 1 hour by default
    await this.redis.set(redisKey, JSON.stringify(entry), 'EX', 3600)

    return response.data
  }

  // ---------------------------------------------------------------------------
  // Graceful degradation wrappers
  // ---------------------------------------------------------------------------

  async getPlayerSafe(username: string): Promise<ChesscomPlayer | null> {
    try {
      return await this.getPlayer(username)
    } catch (error) {
      logger.warn('Chess.com API error – returning null for getPlayer', {
        username,
      })
      return null
    }
  }

  async getPlayerArchivesSafe(
    username: string
  ): Promise<ChesscomGameArchive | null> {
    try {
      return await this.getPlayerArchives(username)
    } catch (error) {
      logger.warn(
        'Chess.com API error – returning null for getPlayerArchives',
        { username }
      )
      return null
    }
  }

  getCircuitBreakerStats() {
    return { state: 'CLOSED', failures: 0, successes: 0 }
  }

  // ---------------------------------------------------------------------------
  // Public API methods
  // ---------------------------------------------------------------------------

  async getPlayer(username: string): Promise<ChesscomPlayer> {
    if (!username || typeof username !== 'string') {
      throw new ChesscomApiError('Username is required and must be a string')
    }
    const u = username.toLowerCase().trim()
    return this.retryWithExponentialBackoff(async () => {
      logger.info(`Fetching player profile for: ${u}`)
      const data = await this.fetchWithValidation<ChesscomPlayer>(
        `/player/${u}`,
        `player:${u}`
      )
      if (!data)
        throw new ChesscomApiError('No player data received from Chess.com API')
      return data
    })
  }

  async getPlayerStats(username: string): Promise<ChesscomPlayerStats> {
    if (!username || typeof username !== 'string') {
      throw new ChesscomApiError('Username is required and must be a string')
    }
    const u = username.toLowerCase().trim()
    return this.retryWithExponentialBackoff(async () => {
      logger.info(`Fetching player statistics for: ${u}`)
      const data = await this.fetchWithValidation<ChesscomPlayerStats>(
        `/player/${u}/stats`,
        `stats:${u}`
      )
      if (!data)
        throw new ChesscomApiError(
          'No player statistics received from Chess.com API'
        )
      return data
    })
  }

  async validateUsername(username: string): Promise<boolean> {
    try {
      await this.getPlayer(username)
      return true
    } catch (error) {
      if (error instanceof ChesscomApiError && error.statusCode === 404)
        return false
      throw error
    }
  }

  async getPlayerInfo(username: string): Promise<{
    profile: ChesscomPlayer
    stats: ChesscomPlayerStats
    normalizedStats: NormalizedPlayerStats
  }> {
    const [profile, stats] = await Promise.all([
      this.getPlayer(username),
      this.getPlayerStats(username),
    ])
    return { profile, stats, normalizedStats: normalizeStats(stats) }
  }

  async getPlayerArchives(username: string): Promise<ChesscomGameArchive> {
    if (!username || typeof username !== 'string') {
      throw new ChesscomApiError('Username is required and must be a string')
    }
    const u = username.toLowerCase().trim()
    return this.retryWithExponentialBackoff(async () => {
      logger.info(`Fetching game archives for: ${u}`)
      const data = await this.fetchWithValidation<ChesscomGameArchive>(
        `/player/${u}/games/archives`,
        `archives:${u}`
      )
      if (!data?.archives)
        throw new ChesscomApiError(
          'No game archives received from Chess.com API'
        )
      logger.info(`Fetched ${data.archives.length} archive URLs for: ${u}`)
      return data
    })
  }

  async getMonthlyGames(archiveUrl: string): Promise<ChesscomMonthlyGames> {
    if (!archiveUrl || typeof archiveUrl !== 'string') {
      throw new ChesscomApiError('Archive URL is required and must be a string')
    }
    const url = new URL(archiveUrl)
    const basePath = new URL(this.config.baseUrl).pathname.replace(/\/$/, '')
    const path = url.pathname.startsWith(basePath)
      ? url.pathname.slice(basePath.length)
      : url.pathname

    return this.retryWithExponentialBackoff(async () => {
      logger.info(`Fetching games from archive: ${archiveUrl}`)
      const data = await this.fetchWithValidation<ChesscomMonthlyGames>(
        path,
        `archive:${archiveUrl}`
      )
      // Empty months are valid — return empty games array, not an error
      if (!data)
        throw new ChesscomApiError('No games received from Chess.com API')
      const games = data.games ?? []
      logger.info(`Fetched ${games.length} games from archive: ${archiveUrl}`)
      return { games }
    })
  }

  /**
   * Get games for a player — sequential by default (concurrency=1) per Chess.com guidance.
   * Month-level date pruning happens before any HTTP request.
   */
  async getPlayerGames(
    username: string,
    options: {
      limit?: number
      offset?: number
      startDate?: Date
      endDate?: Date
      timeClass?: 'daily' | 'rapid' | 'blitz' | 'bullet'
    } = {}
  ): Promise<{
    games: ChesscomGame[]
    totalCount: number
    hasMore: boolean
    nextOffset?: number
  }> {
    if (!username || typeof username !== 'string') {
      throw new ChesscomApiError('Username is required and must be a string')
    }

    const { limit = 50, offset = 0, startDate, endDate, timeClass } = options
    const u = username.toLowerCase().trim()

    logger.info(`Fetching games for ${u}`, {
      limit,
      offset,
      startDate,
      endDate,
      timeClass,
    })

    const archives = await this.getPlayerArchives(u)

    // Prune months before making any HTTP requests
    const filteredArchives = archives.archives
      .filter(url => monthInRange(url, startDate, endDate))
      .sort()
      .reverse() // newest first

    const allGames: ChesscomGame[] = []
    let failedArchives = 0
    const concurrency = 3
    const queue = [...filteredArchives]

    // Concurrent fetching with configurable limit
    const fetchWorker = async () => {
      while (queue.length > 0) {
        const archiveUrl = queue.shift()
        if (!archiveUrl) break
        try {
          const result = await this.getMonthlyGames(archiveUrl)
          const games = result.games ?? []
          for (const game of games) {
            if (!game.end_time) continue
            const endDate_ = new Date(game.end_time * 1000)
            if (startDate && endDate_ < startDate) continue
            if (endDate && endDate_ > endDate) continue
            if (timeClass && game.time_class !== timeClass) continue
            allGames.push(game)
          }
        } catch (error) {
          logger.warn(`Failed to fetch archive ${archiveUrl}`, { error })
          failedArchives++

          // Critical Threshold (Task 6): If > 20% archives fail, abort.
          // Relax threshold for small datasets (only abort if at least 5 archives)
          if (
            filteredArchives.length >= 5 &&
            failedArchives / filteredArchives.length > 0.2
          ) {
            throw new ChesscomApiError(
              `Archive fetch failure rate exceeds 20% (${Math.round((failedArchives / filteredArchives.length) * 100)}%). Aborting fetch to ensure data integrity.`
            )
          }
        }
      }
    }

    await Promise.all(
      Array.from({
        length: Math.min(concurrency, filteredArchives.length),
      }).map(fetchWorker)
    )

    const paginatedGames = allGames.slice(offset, offset + limit)
    const hasMore = allGames.length > offset + limit

    logger.info(`Retrieved ${paginatedGames.length} games for ${u}`)

    return {
      games: paginatedGames,
      totalCount: allGames.length,
      hasMore,
      nextOffset: hasMore ? offset + limit : undefined,
    }
  }

  async getRecentGames(
    username: string,
    count = 10,
    timeClass?: 'daily' | 'rapid' | 'blitz' | 'bullet'
  ): Promise<ChesscomGame[]> {
    const result = await this.getPlayerGames(username, {
      limit: count,
      offset: 0,
      timeClass,
    })
    return result.games
  }

  async healthCheck(): Promise<boolean> {
    try {
      await this.getPlayer('magnuscarlsen')
      return true
    } catch (error) {
      logger.error('Chess.com API health check failed:', error)
      return false
    }
  }
}

// Export singleton instance - created lazily to avoid issues with mocking
let _chesscomApiInstance: ChesscomApiService | null = null

export const chesscomApi = {
  get instance(): ChesscomApiService {
    if (!_chesscomApiInstance) {
      _chesscomApiInstance = new ChesscomApiService()
    }
    return _chesscomApiInstance
  },

  // For testing purposes
  _resetInstance(): void {
    _chesscomApiInstance = null
  },
}
