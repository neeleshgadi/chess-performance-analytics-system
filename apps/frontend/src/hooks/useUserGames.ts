import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface GameSummary {
  id: string
  chesscomId: string
  white: string
  black: string
  whiteRating?: number
  blackRating?: number
  result: string
  timeControl: string
  date: string
  status: string
  accuracyScore?: number
}

export interface GameListResult {
  games: GameSummary[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export function useUserGames(userId: string | undefined, page = 1, limit = 20) {
  return useQuery<GameListResult>({
    queryKey: ['userGames', userId, page, limit],
    queryFn: async () => {
      const { data } = await apiClient.get<GameListResult>(
        `/users/${userId}/games`,
        { params: { page, limit } }
      )
      return data
    },
    enabled: !!userId,
  })
}
