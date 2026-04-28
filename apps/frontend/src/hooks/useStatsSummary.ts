import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface TimeControlSummary {
  timeControl: string
  totalGames: number
  averageAccuracy: number | null
  averageCentipawnLoss: number | null
  winRate: number | null
  brilliantRate: number | null
  greatRate: number | null
  bestRate: number | null
  bookRate: number | null
  missRate: number | null
  excellentRate: number | null
  goodRate: number | null
  inaccuracyRate: number | null
  mistakeRate: number | null
  blunderRate: number | null
}

export interface StatsSummaryResult {
  userId: string
  username: string
  lastUpdated: string
  summary: {
    totalGames: number
    completedGames: number
    averageAccuracy: number | null
    averageCentipawnLoss: number | null
    brilliantRate: number | null
    greatRate: number | null
    bestRate: number | null
    bookRate: number | null
    missRate: number | null
    excellentRate: number | null
    goodRate: number | null
    inaccuracyRate: number | null
    mistakeRate: number | null
    blunderRate: number | null
    winRate: number | null
    trend: 'improving' | 'declining' | 'stable' | null
  }
  statistics: TimeControlSummary[]
  trends: Array<{
    date: string
    gamesPlayed: number
    accuracyScore: number
    centipawnLoss: number
    winRate: number
  }>
}

export function useStatsSummary(userId: string | undefined) {
  return useQuery<StatsSummaryResult>({
    queryKey: ['statsSummary', userId],
    queryFn: async () => {
      const { data } = await apiClient.get<StatsSummaryResult>(
        `/stats/${userId}/summary`
      )
      return data
    },
    enabled: !!userId,
  })
}
