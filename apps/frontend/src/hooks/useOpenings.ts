import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface OpeningStats {
  opening: string
  games: number
  averageAccuracy: number | null
  winRate: number | null
  color: string
}

export interface OpeningsResult {
  userId: string
  openings: OpeningStats[]
}

export function useOpenings(userId: string | undefined, timeControl?: string, limit = 10) {
  return useQuery<OpeningsResult>({
    queryKey: ['openings', userId, timeControl, limit],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (timeControl && timeControl !== 'all') params.append('timeControl', timeControl)
      params.append('limit', limit.toString())

      const { data } = await apiClient.get<OpeningsResult>(
        `/stats/${userId}/openings?${params.toString()}`
      )
      return data
    },
    enabled: !!userId,
  })
}
