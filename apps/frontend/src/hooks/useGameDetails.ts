import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface GameDetailsResult {
  game: {
    id: string
    white: { username: string; rating: number | null }
    black: { username: string; rating: number | null }
    result: string
    timeControl: { display: string }
    date: string
    status: string
    opening?: string | null
    eco?: string | null
  }
  analysis: {
    accuracyScore: number | null
    totalMoves: number
    totalCentipawnLoss: number
    moveClassification: Record<string, number>
    white?: {
      accuracyScore: number | null
      totalMoves: number
      moveClassification: Record<string, number>
    }
    black?: {
      accuracyScore: number | null
      totalMoves: number
      moveClassification: Record<string, number>
    }
  } | null
}

interface ApiResponse {
  gameId: string
  metadata: {
    white: string
    black: string
    whiteRating: number | null
    blackRating: number | null
    result: string
    timeControl: string
    date: string
    status: string
    opening?: string | null
    eco?: string | null
  }
  analysis?: {
    accuracyScore: number | null
    totalMoves: number
    totalCentipawnLoss: number
    moveClassification: Record<string, number>
    white?: {
      accuracyScore: number | null
      totalMoves: number
      moveClassification: Record<string, number>
    }
    black?: {
      accuracyScore: number | null
      totalMoves: number
      moveClassification: Record<string, number>
    }
  }
}

export function useGameDetails(gameId: string | undefined) {
  return useQuery<GameDetailsResult>({
    queryKey: ['gameDetails', gameId],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiResponse>(`/games/${gameId}`, {
        headers: { 'Cache-Control': 'no-cache' },
      })
      return {
        game: {
          id: data.gameId,
          white: {
            username: data.metadata.white,
            rating: data.metadata.whiteRating,
          },
          black: {
            username: data.metadata.black,
            rating: data.metadata.blackRating,
          },
          result: data.metadata.result,
          timeControl: { display: data.metadata.timeControl },
          date: data.metadata.date,
          status: data.metadata.status,
          opening: data.metadata.opening,
          eco: data.metadata.eco,
        },
        analysis: data.analysis ?? null,
      }
    },
    enabled: !!gameId,
    // Poll every 8s while analysis is running, stop when done
    refetchInterval: query => {
      const status = query.state.data?.game?.status?.toUpperCase()
      if (status === 'PENDING' || status === 'IN_PROGRESS') return 8000
      return false
    },
  })
}
