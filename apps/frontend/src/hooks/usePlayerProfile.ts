import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface ChesscomPlayer {
  username: string
  avatar?: string
  title?: string
  followers?: number
  country?: string
  joined?: number
  status?: string
}

export interface PlayerProfileResult {
  profile: ChesscomPlayer
  normalizedStats: {
    bullet: { last?: { rating: number } } | null
    blitz: { last?: { rating: number } } | null
    rapid: { last?: { rating: number } } | null
  }
}

export function usePlayerProfile(username: string) {
  const normalizedUsername = username.trim().toLowerCase()
  const isValid = normalizedUsername.length >= 3 && normalizedUsername.length <= 25

  return useQuery<PlayerProfileResult, Error>({
    queryKey: ['playerProfile', normalizedUsername],
    queryFn: async () => {
      const { data } = await apiClient.get<PlayerProfileResult>(
        `/users/profile/${normalizedUsername}`
      )
      return data
    },
    enabled: isValid && !!normalizedUsername,
    staleTime: 10 * 60 * 1000, // 10 minutes cache
    gcTime: 30 * 60 * 1000,    // 30 minutes garbage collection
    refetchOnWindowFocus: false, // Don't refetch when switching tabs
    retry: false, 
  })
}
