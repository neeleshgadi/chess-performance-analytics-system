import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface PlayerDna {
  attack: number
  defense: number
  consistency: number
  stamina: number
  tactics: number
}

export interface RivalProfile {
  username: string
  games: number
  userWins: number
  opponentWins: number
  draws: number
  winRate: number
}

export interface OpeningMastery {
  name: string
  games: number
  winRate: number
  accuracy: number
}

export function usePlayerDna(userId?: string) {
  return useQuery<PlayerDna>({
    queryKey: ['playerDna', userId],
    queryFn: async () => {
      const { data } = await apiClient.get(`/users/${userId}/dna`)
      return data
    },
    enabled: !!userId,
  })
}

export function useRivals(userId?: string) {
  return useQuery<RivalProfile[]>({
    queryKey: ['rivals', userId],
    queryFn: async () => {
      const { data } = await apiClient.get(`/users/${userId}/rivals`)
      return data
    },
    enabled: !!userId,
  })
}

export function useOpenings(userId?: string) {
  return useQuery<OpeningMastery[]>({
    queryKey: ['openings', userId],
    queryFn: async () => {
      const { data } = await apiClient.get(`/users/${userId}/openings`)
      return data
    },
    enabled: !!userId,
  })
}
