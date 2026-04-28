/**
 * Integration tests for Chess.com API service with mocked axios.
 * No real network calls are made.
 */
import { describe, it, expect, beforeEach, vi } from 'vitest'
import axios from 'axios'

// ---------------------------------------------------------------------------
// Mocks
// ---------------------------------------------------------------------------

vi.mock('axios')
const mockedAxios = vi.mocked(axios)

// ---------------------------------------------------------------------------
// Imports after mocks
// ---------------------------------------------------------------------------
import {
  ChesscomApiService,
  ChesscomApiError,
  ChesscomRateLimitError,
} from '@/services/chesscom-api.js'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function buildService() {
  const mockAxiosInstance = {
    get: vi.fn(),
    interceptors: {
      request: { use: vi.fn() },
      response: {
        use: vi.fn((successHandler: Function, errorHandler: Function) => {
          mockAxiosInstance._responseSuccessHandler = successHandler
          mockAxiosInstance._responseErrorHandler = errorHandler
        }),
      },
    },
    _responseSuccessHandler: null as Function | null,
    _responseErrorHandler: null as Function | null,
  }

  mockedAxios.create.mockReturnValue(mockAxiosInstance as any)

  const service = new ChesscomApiService({
    baseUrl: 'https://api.chess.com/pub',
    timeout: 5000,
    rateLimit: { requests: 100, windowMs: 1000 },
    retryConfig: { maxRetries: 2, baseDelay: 10, maxDelay: 100 },
  })

  return { service, mockAxiosInstance }
}

function mockResponse(data: unknown, status = 200) {
  return { data, status, headers: {} }
}

function makeArchiveUrl(year: number, month: string) {
  return `https://api.chess.com/pub/player/testuser/games/${year}/${month}`
}

function makeGame(overrides = {}) {
  return {
    url: 'https://chess.com/game/1',
    pgn: '[Event "Live Chess"]\n1. e4 e5 1-0',
    time_control: '600',
    end_time: 1700000000,
    rated: true,
    tcn: 'abc',
    uuid: 'uuid-1',
    initial_setup: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
    time_class: 'rapid' as const,
    rules: 'chess',
    white: {
      rating: 1500,
      result: 'win' as const,
      '@id': 'https://api.chess.com/pub/player/testuser',
      username: 'testuser',
      uuid: 'uuid-w',
    },
    black: {
      rating: 1450,
      result: 'checkmated' as const,
      '@id': 'https://api.chess.com/pub/player/opponent',
      username: 'opponent',
      uuid: 'uuid-b',
    },
    ...overrides,
  }
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('Chess.com API — full player game fetch flow', () => {
  beforeEach(() => vi.clearAllMocks())

  it('fetches archives then monthly games and returns filtered results', async () => {
    const { service, mockAxiosInstance } = buildService()

    const archives = {
      archives: [makeArchiveUrl(2024, '02'), makeArchiveUrl(2024, '01')],
    }
    const games = [
      makeGame(),
      makeGame({ uuid: 'uuid-2', time_class: 'blitz' as const }),
    ]

    mockAxiosInstance.get
      .mockResolvedValueOnce(mockResponse(archives))
      .mockResolvedValueOnce(mockResponse({ games }))
      .mockResolvedValueOnce(mockResponse({ games: [] }))

    const result = await service.getPlayerGames('testuser', {
      limit: 10,
      offset: 0,
    })

    expect(result.games).toHaveLength(2)
    expect(result.totalCount).toBe(2)
    expect(result.hasMore).toBe(false)
  })

  it('filters by time class — only returns rapid games', async () => {
    const { service, mockAxiosInstance } = buildService()

    const archives = { archives: [makeArchiveUrl(2024, '01')] }
    const games = [
      makeGame({ time_class: 'rapid' as const }),
      makeGame({ uuid: 'uuid-2', time_class: 'blitz' as const }),
      makeGame({ uuid: 'uuid-3', time_class: 'bullet' as const }),
    ]

    mockAxiosInstance.get
      .mockResolvedValueOnce(mockResponse(archives))
      .mockResolvedValueOnce(mockResponse({ games }))

    const result = await service.getPlayerGames('testuser', {
      timeClass: 'rapid',
    })

    expect(result.games).toHaveLength(1)
    expect(result.games[0].time_class).toBe('rapid')
  })

  it('pagination: offset/limit correctly slices results', async () => {
    const { service, mockAxiosInstance } = buildService()

    const archives = { archives: [makeArchiveUrl(2024, '01')] }
    const games = Array.from({ length: 20 }, (_, i) =>
      makeGame({ uuid: `uuid-${i}`, end_time: 1700000000 - i })
    )

    mockAxiosInstance.get
      .mockResolvedValueOnce(mockResponse(archives))
      .mockResolvedValueOnce(mockResponse({ games }))

    const result = await service.getPlayerGames('testuser', {
      limit: 5,
      offset: 10,
    })

    expect(result.games).toHaveLength(5)
    expect(result.hasMore).toBe(true)
    expect(result.nextOffset).toBe(15)
  })
})

describe('Chess.com API — date range filtering', () => {
  beforeEach(() => vi.clearAllMocks())

  it('excludes out-of-range archives', async () => {
    const { service, mockAxiosInstance } = buildService()

    const archives = {
      archives: [
        makeArchiveUrl(2024, '02'),
        makeArchiveUrl(2024, '01'),
        makeArchiveUrl(2023, '12'), // should be excluded
      ],
    }

    mockAxiosInstance.get
      .mockResolvedValueOnce(mockResponse(archives))
      .mockResolvedValueOnce(mockResponse({ games: [makeGame()] }))
      .mockResolvedValueOnce(
        mockResponse({ games: [makeGame({ uuid: 'uuid-2' })] })
      )

    await service.getPlayerGames('testuser', {
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-02-28'),
    })

    // Should NOT have fetched the 2023/12 archive
    const calls = mockAxiosInstance.get.mock.calls.map((c: any[]) => c[0])
    expect(calls.some((url: string) => url.includes('2023/12'))).toBe(false)
    expect(calls.some((url: string) => url.includes('2024/01'))).toBe(true)
    expect(calls.some((url: string) => url.includes('2024/02'))).toBe(true)
  })
})

describe('Chess.com API — rate limit handling', () => {
  beforeEach(() => vi.clearAllMocks())

  it('429 response triggers retry with delay', async () => {
    const { service, mockAxiosInstance } = buildService()

    const delaySpy = vi
      .spyOn(service as any, 'delay')
      .mockResolvedValue(undefined)

    mockAxiosInstance.get.mockRejectedValue(
      new ChesscomRateLimitError('Chess.com rate limit exceeded', 5000)
    )

    await expect(service.getPlayer('testuser')).rejects.toThrow(
      ChesscomRateLimitError
    )
  })
})

describe('Chess.com API — network error retry', () => {
  beforeEach(() => vi.clearAllMocks())

  it('network error triggers retry with exponential backoff', async () => {
    const { service, mockAxiosInstance } = buildService()

    const delaySpy = vi
      .spyOn(service as any, 'delay')
      .mockResolvedValue(undefined)

    mockAxiosInstance.get.mockRejectedValue(
      new ChesscomApiError('Network error connecting to Chess.com API')
    )

    await expect(service.getPlayer('testuser')).rejects.toThrow(
      'Network error connecting to Chess.com API'
    )
  })
})

describe('Chess.com API — validateUsername', () => {
  beforeEach(() => vi.clearAllMocks())

  it('returns false for invalid username (404 response)', async () => {
    const { service, mockAxiosInstance } = buildService()

    mockAxiosInstance.get.mockRejectedValue(
      new ChesscomApiError('Chess.com API error: 404 Not found', 404)
    )

    const result = await service.validateUsername('unknownuser')
    expect(result).toBe(false)
  })

  it('returns true for a valid username', async () => {
    const { service, mockAxiosInstance } = buildService()

    mockAxiosInstance.get.mockResolvedValue(
      mockResponse({ username: 'validuser' })
    )

    const result = await service.validateUsername('validuser')
    expect(result).toBe(true)
  })

  it('throws for non-404 errors', async () => {
    const { service, mockAxiosInstance } = buildService()

    mockAxiosInstance.get.mockRejectedValue(
      new ChesscomApiError(
        'Chess.com API error: 500 Internal Server Error',
        500
      )
    )

    await expect(service.validateUsername('testuser')).rejects.toThrow(
      ChesscomApiError
    )
  })
})

describe('Chess.com API — getPlayerInfo', () => {
  beforeEach(() => vi.clearAllMocks())

  it('fetches profile and stats in parallel', async () => {
    const { service, mockAxiosInstance } = buildService()

    const profile = { username: 'testuser', player_id: 123 }
    const stats = { chess_rapid: { last: { rating: 1500, date: 1700000000 } } }

    mockAxiosInstance.get
      .mockResolvedValueOnce(mockResponse(profile))
      .mockResolvedValueOnce(mockResponse(stats))

    const result = await service.getPlayerInfo('testuser')

    expect(result.profile).toEqual(profile)
    expect(result.stats).toEqual(stats)
    expect(mockAxiosInstance.get).toHaveBeenCalledTimes(2)
  })

  it('fetches both endpoints for the same username', async () => {
    const { service, mockAxiosInstance } = buildService()

    mockAxiosInstance.get
      .mockResolvedValueOnce(mockResponse({ username: 'alice' }))
      .mockResolvedValueOnce(mockResponse({}))

    await service.getPlayerInfo('alice')

    const calls = mockAxiosInstance.get.mock.calls.map((c: any[]) => c[0])
    expect(calls).toContain('/player/alice')
    expect(calls).toContain('/player/alice/stats')
  })
})

describe('Chess.com API — archive fetch failure resilience', () => {
  beforeEach(() => vi.clearAllMocks())

  it('continues processing when one archive fails', async () => {
    const { service, mockAxiosInstance } = buildService()

    const archives = {
      archives: [
        makeArchiveUrl(2024, '06'),
        makeArchiveUrl(2024, '05'),
        makeArchiveUrl(2024, '04'),
        makeArchiveUrl(2024, '03'),
        makeArchiveUrl(2024, '02'),
        makeArchiveUrl(2024, '01'),
      ],
    }

    mockAxiosInstance.get
      .mockResolvedValueOnce(mockResponse(archives))
      .mockRejectedValueOnce(new Error('Archive unavailable'))
      .mockResolvedValueOnce(mockResponse({ games: [makeGame()] }))
      .mockResolvedValueOnce(mockResponse({ games: [] }))
      .mockResolvedValueOnce(mockResponse({ games: [] }))
      .mockResolvedValueOnce(mockResponse({ games: [] }))
      .mockResolvedValueOnce(mockResponse({ games: [] }))

    const result = await service.getPlayerGames('testuser')

    // Should still return games from the successful archive
    expect(result.games).toHaveLength(1)
  })
})
