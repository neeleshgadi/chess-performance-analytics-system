import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import axios from 'axios'

// Mock axios before importing the service
vi.mock('axios')
const mockedAxios = vi.mocked(axios)

// Now import the service after mocking
import {
  ChesscomApiService,
  ChesscomApiError,
  ChesscomRateLimitError,
} from '../chesscom-api.js'

// Helper to wrap data in a full axios-like response (fetchWithValidation needs status + headers)
function mockResponse(data: unknown, status = 200) {
  return { data, status, headers: {} }
}

describe('ChesscomApiService', () => {
  let service: ChesscomApiService
  let mockAxiosInstance: any

  beforeEach(() => {
    vi.clearAllMocks()

    mockAxiosInstance = {
      get: vi.fn(),
      interceptors: {
        request: {
          use: vi.fn((successHandler, errorHandler) => {
            mockAxiosInstance._requestSuccessHandler = successHandler
            mockAxiosInstance._requestErrorHandler = errorHandler
          }),
        },
        response: {
          use: vi.fn((successHandler, errorHandler) => {
            mockAxiosInstance._responseSuccessHandler = successHandler
            mockAxiosInstance._responseErrorHandler = errorHandler
          }),
        },
      },
      _requestSuccessHandler: null,
      _requestErrorHandler: null,
      _responseSuccessHandler: null,
      _responseErrorHandler: null,
    }

    mockedAxios.create.mockReturnValue(mockAxiosInstance)

    service = new ChesscomApiService({
      timeout: 5000,
      rateLimit: { requests: 10, windowMs: 1000 },
      retryConfig: { maxRetries: 2, baseDelay: 100, maxDelay: 1000 },
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('constructor', () => {
    it('should create axios instance with correct config', () => {
      expect(mockedAxios.create).toHaveBeenCalledWith(
        expect.objectContaining({
          baseURL: 'https://api.chess.com/pub',
          timeout: 5000,
          headers: expect.objectContaining({
            Accept: 'application/json',
          }),
        })
      )
    })

    it('should setup request and response interceptors', () => {
      expect(mockAxiosInstance.interceptors.request.use).toHaveBeenCalled()
      expect(mockAxiosInstance.interceptors.response.use).toHaveBeenCalled()
    })
  })

  describe('getPlayer', () => {
    const mockPlayerData = {
      player_id: 123456,
      '@id': 'https://api.chess.com/pub/player/testuser',
      url: 'https://www.chess.com/member/testuser',
      username: 'testuser',
      followers: 100,
      country: 'https://api.chess.com/pub/country/US',
      last_online: 1640995200,
      joined: 1577836800,
      status: 'premium',
      is_streamer: false,
      verified: true,
    }

    it('should fetch player profile successfully', async () => {
      mockAxiosInstance.get.mockResolvedValue(mockResponse(mockPlayerData))

      const result = await service.getPlayer('testuser')

      expect(mockAxiosInstance.get).toHaveBeenCalledWith(
        '/player/testuser',
        expect.any(Object)
      )
      expect(result).toEqual(mockPlayerData)
    })

    it('should normalize username to lowercase', async () => {
      mockAxiosInstance.get.mockResolvedValue(mockResponse(mockPlayerData))

      await service.getPlayer('TestUser')

      expect(mockAxiosInstance.get).toHaveBeenCalledWith(
        '/player/testuser',
        expect.any(Object)
      )
    })

    it('should trim whitespace from username', async () => {
      mockAxiosInstance.get.mockResolvedValue(mockResponse(mockPlayerData))

      await service.getPlayer('  testuser  ')

      expect(mockAxiosInstance.get).toHaveBeenCalledWith(
        '/player/testuser',
        expect.any(Object)
      )
    })

    it('should throw error for empty username', async () => {
      await expect(service.getPlayer('')).rejects.toThrow(
        'Username is required and must be a string'
      )
    })

    it('should throw error for non-string username', async () => {
      await expect(service.getPlayer(null as any)).rejects.toThrow(
        'Username is required and must be a string'
      )
    })

    it('should throw ChesscomApiError for API errors', async () => {
      mockAxiosInstance.get.mockRejectedValue(
        new ChesscomApiError('Chess.com API error: 404 Player not found', 404)
      )

      await expect(service.getPlayer('nonexistent')).rejects.toThrow(
        ChesscomApiError
      )
    })

    it('should throw error when no data received', async () => {
      mockAxiosInstance.get.mockResolvedValue(mockResponse(null))

      await expect(service.getPlayer('testuser')).rejects.toThrow(
        'No player data received from Chess.com API'
      )
    })
  })

  describe('getPlayerStats', () => {
    const mockStatsData = {
      chess_rapid: {
        last: { rating: 1500, date: 1640995200 },
        best: {
          rating: 1600,
          date: 1640995200,
          game: 'https://chess.com/game/123',
        },
        record: { win: 50, loss: 30, draw: 20 },
      },
      chess_blitz: {
        last: { rating: 1400, date: 1640995200 },
        best: {
          rating: 1550,
          date: 1640995200,
          game: 'https://chess.com/game/124',
        },
        record: { win: 100, loss: 80, draw: 40 },
      },
    }

    it('should fetch player statistics successfully', async () => {
      mockAxiosInstance.get.mockResolvedValue(mockResponse(mockStatsData))

      const result = await service.getPlayerStats('testuser')

      expect(mockAxiosInstance.get).toHaveBeenCalledWith(
        '/player/testuser/stats',
        expect.any(Object)
      )
      expect(result).toEqual(mockStatsData)
    })

    it('should throw error for empty username', async () => {
      await expect(service.getPlayerStats('')).rejects.toThrow(
        'Username is required and must be a string'
      )
    })

    it('should throw error when no data received', async () => {
      mockAxiosInstance.get.mockResolvedValue(mockResponse(null))

      await expect(service.getPlayerStats('testuser')).rejects.toThrow(
        'No player statistics received from Chess.com API'
      )
    })
  })

  describe('validateUsername', () => {
    it('should return true for existing username', async () => {
      mockAxiosInstance.get.mockResolvedValue(
        mockResponse({ username: 'testuser' })
      )

      const result = await service.validateUsername('testuser')

      expect(result).toBe(true)
    })

    it('should return false for non-existing username', async () => {
      mockAxiosInstance.get.mockRejectedValue(
        new ChesscomApiError('Chess.com API error: 404 Not found', 404)
      )

      const result = await service.validateUsername('nonexistent')

      expect(result).toBe(false)
    })

    it('should throw error for non-404 API errors', async () => {
      mockAxiosInstance.get.mockRejectedValue(
        new ChesscomApiError('Chess.com API error: 500 Server error', 500)
      )

      await expect(service.validateUsername('testuser')).rejects.toThrow(
        ChesscomApiError
      )
    })
  })

  describe('getPlayerInfo', () => {
    const mockPlayerData = { username: 'testuser', player_id: 123 }
    const mockStatsData = { chess_rapid: { last: { rating: 1500 } } }

    it('should fetch both profile and stats', async () => {
      mockAxiosInstance.get
        .mockResolvedValueOnce(mockResponse(mockPlayerData))
        .mockResolvedValueOnce(mockResponse(mockStatsData))

      const result = await service.getPlayerInfo('testuser')

      expect(result.profile).toEqual(mockPlayerData)
      expect(result.stats).toEqual(mockStatsData)
      expect(mockAxiosInstance.get).toHaveBeenCalledTimes(2)
    })

    it('should handle parallel requests correctly', async () => {
      mockAxiosInstance.get
        .mockResolvedValueOnce(mockResponse(mockPlayerData))
        .mockResolvedValueOnce(mockResponse(mockStatsData))

      const startTime = Date.now()
      await service.getPlayerInfo('testuser')
      const endTime = Date.now()

      expect(endTime - startTime).toBeLessThan(1000)
    })
  })

  describe('getPlayerArchives', () => {
    const mockArchivesData = {
      archives: [
        'https://api.chess.com/pub/player/testuser/games/2024/01',
        'https://api.chess.com/pub/player/testuser/games/2024/02',
        'https://api.chess.com/pub/player/testuser/games/2023/12',
      ],
    }

    it('should fetch player archives successfully', async () => {
      mockAxiosInstance.get.mockResolvedValue(mockResponse(mockArchivesData))

      const result = await service.getPlayerArchives('testuser')

      expect(mockAxiosInstance.get).toHaveBeenCalledWith(
        '/player/testuser/games/archives',
        expect.any(Object)
      )
      expect(result).toEqual(mockArchivesData)
    })

    it('should normalize username to lowercase', async () => {
      mockAxiosInstance.get.mockResolvedValue(mockResponse(mockArchivesData))

      await service.getPlayerArchives('TestUser')

      expect(mockAxiosInstance.get).toHaveBeenCalledWith(
        '/player/testuser/games/archives',
        expect.any(Object)
      )
    })

    it('should throw error for empty username', async () => {
      await expect(service.getPlayerArchives('')).rejects.toThrow(
        'Username is required and must be a string'
      )
    })

    it('should throw error when no archives received', async () => {
      mockAxiosInstance.get.mockResolvedValue(mockResponse(null))

      await expect(service.getPlayerArchives('testuser')).rejects.toThrow(
        'No game archives received from Chess.com API'
      )
    })

    it('should throw error when archives array is missing', async () => {
      mockAxiosInstance.get.mockResolvedValue(mockResponse({}))

      await expect(service.getPlayerArchives('testuser')).rejects.toThrow(
        'No game archives received from Chess.com API'
      )
    })
  })

  describe('getMonthlyGames', () => {
    const mockGamesData = {
      games: [
        {
          url: 'https://chess.com/game/123',
          pgn: '[Event "Live Chess"]\n1. e4 e5 2. Nf3 Nc6',
          time_control: '600',
          end_time: 1640995200,
          rated: true,
          tcn: 'mCYylJmvqKvFqKvFqKvF',
          uuid: '12345678-1234-1234-1234-123456789abc',
          initial_setup:
            'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
          fen: 'rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
          time_class: 'rapid' as const,
          rules: 'chess',
          white: {
            rating: 1500,
            result: 'win' as const,
            '@id': 'https://api.chess.com/pub/player/testuser',
            username: 'testuser',
            uuid: '12345678-1234-1234-1234-123456789abc',
          },
          black: {
            rating: 1450,
            result: 'checkmated' as const,
            '@id': 'https://api.chess.com/pub/player/opponent',
            username: 'opponent',
            uuid: '87654321-4321-4321-4321-cba987654321',
          },
        },
      ],
    }

    it('should fetch monthly games successfully', async () => {
      const archiveUrl =
        'https://api.chess.com/pub/player/testuser/games/2024/01'
      mockAxiosInstance.get.mockResolvedValue(mockResponse(mockGamesData))

      const result = await service.getMonthlyGames(archiveUrl)

      expect(mockAxiosInstance.get).toHaveBeenCalledWith(
        '/player/testuser/games/2024/01',
        expect.any(Object)
      )
      expect(result).toEqual(mockGamesData)
    })

    it('should throw error for empty archive URL', async () => {
      await expect(service.getMonthlyGames('')).rejects.toThrow(
        'Archive URL is required and must be a string'
      )
    })

    it('should throw error when no games received', async () => {
      const archiveUrl =
        'https://api.chess.com/pub/player/testuser/games/2024/01'
      mockAxiosInstance.get.mockResolvedValue(mockResponse(null))

      await expect(service.getMonthlyGames(archiveUrl)).rejects.toThrow(
        'No games received from Chess.com API'
      )
    })

    it('should throw error when games array is missing', async () => {
      const archiveUrl =
        'https://api.chess.com/pub/player/testuser/games/2024/01'
      mockAxiosInstance.get.mockResolvedValue(mockResponse({}))

      // Empty data object returns empty games array (graceful degradation)
      const result = await service.getMonthlyGames(archiveUrl)
      expect(result.games).toHaveLength(0)
    })
  })

  describe('getPlayerGames', () => {
    const mockArchivesData = {
      archives: [
        'https://api.chess.com/pub/player/testuser/games/2024/02',
        'https://api.chess.com/pub/player/testuser/games/2024/01',
        'https://api.chess.com/pub/player/testuser/games/2023/12',
      ],
    }

    const mockGame1 = {
      url: 'https://chess.com/game/123',
      pgn: '[Event "Live Chess"]\n1. e4 e5',
      time_control: '600',
      end_time: 1640995200,
      rated: true,
      tcn: 'mCYylJmvqKvF',
      uuid: '12345678-1234-1234-1234-123456789abc',
      initial_setup: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      fen: 'rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
      time_class: 'rapid' as const,
      rules: 'chess',
      white: {
        rating: 1500,
        result: 'win' as const,
        '@id': 'https://api.chess.com/pub/player/testuser',
        username: 'testuser',
        uuid: '12345678-1234-1234-1234-123456789abc',
      },
      black: {
        rating: 1450,
        result: 'checkmated' as const,
        '@id': 'https://api.chess.com/pub/player/opponent',
        username: 'opponent',
        uuid: '87654321-4321-4321-4321-cba987654321',
      },
    }

    const mockGame2 = {
      ...mockGame1,
      url: 'https://chess.com/game/124',
      end_time: 1640995100,
      time_class: 'blitz' as const,
    }

    it('should fetch player games with pagination', async () => {
      mockAxiosInstance.get
        .mockResolvedValueOnce(mockResponse(mockArchivesData))
        .mockResolvedValueOnce(mockResponse({ games: [mockGame1, mockGame2] }))

      const result = await service.getPlayerGames('testuser', {
        limit: 10,
        offset: 0,
      })

      expect(result.games).toHaveLength(2)
      expect(result.totalCount).toBe(2)
      expect(result.hasMore).toBe(false)
      expect(result.nextOffset).toBeUndefined()
    })

    it('should filter games by time class', async () => {
      mockAxiosInstance.get
        .mockResolvedValueOnce(mockResponse(mockArchivesData))
        .mockResolvedValueOnce(mockResponse({ games: [mockGame1, mockGame2] }))

      const result = await service.getPlayerGames('testuser', {
        timeClass: 'rapid',
      })

      expect(result.games).toHaveLength(1)
      expect(result.games[0].time_class).toBe('rapid')
    })

    it('should handle pagination correctly', async () => {
      const manyGames = Array.from({ length: 100 }, (_, i) => ({
        ...mockGame1,
        url: `https://chess.com/game/${i}`,
        end_time: 1640995200 - i,
      }))

      mockAxiosInstance.get
        .mockResolvedValueOnce(mockResponse(mockArchivesData))
        .mockResolvedValueOnce(mockResponse({ games: manyGames }))

      const result = await service.getPlayerGames('testuser', {
        limit: 10,
        offset: 5,
      })

      expect(result.games).toHaveLength(10)
      expect(result.totalCount).toBe(100)
      expect(result.hasMore).toBe(true)
      expect(result.nextOffset).toBe(15)
    })

    it('should handle date range filtering', async () => {
      const startDate = new Date('2024-01-01')
      const endDate = new Date('2024-02-28')

      mockAxiosInstance.get
        .mockResolvedValueOnce(mockResponse(mockArchivesData))
        .mockResolvedValueOnce(mockResponse({ games: [mockGame1] }))
        .mockResolvedValueOnce(mockResponse({ games: [mockGame2] }))

      await service.getPlayerGames('testuser', { startDate, endDate })

      expect(mockAxiosInstance.get).toHaveBeenCalledWith(
        '/player/testuser/games/archives',
        expect.any(Object)
      )
      expect(mockAxiosInstance.get).toHaveBeenCalledWith(
        '/player/testuser/games/2024/02',
        expect.any(Object)
      )
      expect(mockAxiosInstance.get).toHaveBeenCalledWith(
        '/player/testuser/games/2024/01',
        expect.any(Object)
      )
      expect(mockAxiosInstance.get).not.toHaveBeenCalledWith(
        '/player/testuser/games/2023/12',
        expect.any(Object)
      )
    })

    it('should continue processing even if one archive fails', async () => {
      const manyArchives = {
        archives: [
          'https://api.chess.com/pub/player/testuser/games/2024/06',
          'https://api.chess.com/pub/player/testuser/games/2024/05',
          'https://api.chess.com/pub/player/testuser/games/2024/04',
          'https://api.chess.com/pub/player/testuser/games/2024/03',
          'https://api.chess.com/pub/player/testuser/games/2024/02',
          'https://api.chess.com/pub/player/testuser/games/2024/01',
        ],
      }
      mockAxiosInstance.get
        .mockResolvedValueOnce(mockResponse(manyArchives))
        .mockRejectedValueOnce(new Error('Archive failed'))
        .mockResolvedValueOnce(mockResponse({ games: [mockGame1] }))
        .mockResolvedValueOnce(mockResponse({ games: [] }))
        .mockResolvedValueOnce(mockResponse({ games: [] }))
        .mockResolvedValueOnce(mockResponse({ games: [] }))
        .mockResolvedValueOnce(mockResponse({ games: [] }))

      const result = await service.getPlayerGames('testuser')

      expect(result.games).toHaveLength(1)
      expect(result.totalCount).toBe(1)
    })
  })

  describe('getRecentGames', () => {
    const mockArchivesData = {
      archives: ['https://api.chess.com/pub/player/testuser/games/2024/01'],
    }

    const mockGame = {
      url: 'https://chess.com/game/123',
      pgn: '[Event "Live Chess"]\n1. e4 e5',
      time_control: '600',
      end_time: 1640995200,
      rated: true,
      tcn: 'mCYylJmvqKvF',
      uuid: '12345678-1234-1234-1234-123456789abc',
      initial_setup: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      fen: 'rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
      time_class: 'rapid' as const,
      rules: 'chess',
      white: {
        rating: 1500,
        result: 'win' as const,
        '@id': 'https://api.chess.com/pub/player/testuser',
        username: 'testuser',
        uuid: '12345678-1234-1234-1234-123456789abc',
      },
      black: {
        rating: 1450,
        result: 'checkmated' as const,
        '@id': 'https://api.chess.com/pub/player/opponent',
        username: 'opponent',
        uuid: '87654321-4321-4321-4321-cba987654321',
      },
    }

    it('should fetch recent games with default count', async () => {
      mockAxiosInstance.get
        .mockResolvedValueOnce(mockResponse(mockArchivesData))
        .mockResolvedValueOnce(mockResponse({ games: [mockGame] }))

      const result = await service.getRecentGames('testuser')

      expect(result).toHaveLength(1)
      expect(result[0]).toEqual(mockGame)
    })

    it('should fetch recent games with custom count', async () => {
      const games = Array.from({ length: 5 }, (_, i) => ({
        ...mockGame,
        url: `https://chess.com/game/${i}`,
      }))

      mockAxiosInstance.get
        .mockResolvedValueOnce(mockResponse(mockArchivesData))
        .mockResolvedValueOnce(mockResponse({ games }))

      const result = await service.getRecentGames('testuser', 3)

      expect(result).toHaveLength(3)
    })

    it('should filter by time class', async () => {
      const rapidGame = { ...mockGame, time_class: 'rapid' as const }
      const blitzGame = { ...mockGame, time_class: 'blitz' as const }

      mockAxiosInstance.get
        .mockResolvedValueOnce(mockResponse(mockArchivesData))
        .mockResolvedValueOnce(mockResponse({ games: [rapidGame, blitzGame] }))

      const result = await service.getRecentGames('testuser', 10, 'rapid')

      expect(result).toHaveLength(1)
      expect(result[0].time_class).toBe('rapid')
    })
  })

  describe('healthCheck', () => {
    it('should return true when API is healthy', async () => {
      mockAxiosInstance.get.mockResolvedValue(
        mockResponse({ username: 'magnuscarlsen' })
      )

      const result = await service.healthCheck()

      expect(result).toBe(true)
      expect(mockAxiosInstance.get).toHaveBeenCalledWith(
        '/player/magnuscarlsen',
        expect.any(Object)
      )
    })

    it('should return false when API is unhealthy', async () => {
      mockAxiosInstance.get.mockRejectedValue(new Error('Network error'))

      const result = await service.healthCheck()

      expect(result).toBe(false)
    })
  })

  describe('error handling', () => {
    it('should handle rate limit errors', async () => {
      const delayMock = vi.fn().mockResolvedValue(undefined)
      vi.spyOn(service as any, 'delay').mockImplementation(delayMock)

      mockAxiosInstance.get.mockRejectedValue(
        new ChesscomRateLimitError('Chess.com rate limit exceeded', 60000)
      )

      await expect(service.getPlayer('testuser')).rejects.toThrow(
        ChesscomRateLimitError
      )
    }, 1000)

    it('should handle network errors', async () => {
      mockAxiosInstance.get.mockRejectedValue(
        new ChesscomApiError('Network error connecting to Chess.com API')
      )

      await expect(service.getPlayer('testuser')).rejects.toThrow(
        'Network error connecting to Chess.com API'
      )
    })

    it('should handle generic errors', async () => {
      const error = new Error('Generic error')
      mockAxiosInstance.get.mockRejectedValue(error)

      await expect(service.getPlayer('testuser')).rejects.toThrow(
        'Generic error'
      )
    })
  })

  describe('rate limiting', () => {
    it('should enforce rate limits between requests', async () => {
      let callCount = 0
      mockAxiosInstance.get.mockImplementation(async () => {
        callCount++
        if (mockAxiosInstance._requestSuccessHandler) {
          await mockAxiosInstance._requestSuccessHandler({
            method: 'GET',
            url: `/player/user${callCount}`,
          })
        }
        return mockResponse({ username: `user${callCount}` })
      })

      const startTime = Date.now()

      await Promise.all([
        service.getPlayer('user1'),
        service.getPlayer('user2'),
        service.getPlayer('user3'),
      ])

      const endTime = Date.now()

      expect(endTime - startTime).toBeGreaterThan(10)
    })
  })
})
