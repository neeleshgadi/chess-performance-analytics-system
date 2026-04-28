import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface MoveAnalysisResult {
  id: string
  gameId: string
  moveNumber: number
  color: 'WHITE' | 'BLACK'
  move: string
  fen: string
  evaluationBefore: number | null
  evaluationAfter: number | null
  centipawnLoss: number | null
  classification: string | null
  engineDepth: number | null
  analysisTime: number | null
}

export function useGameMoves(gameId: string | undefined, isAnalyzing = false) {
  return useQuery<MoveAnalysisResult[]>({
    queryKey: ['gameMoves', gameId],
    queryFn: async () => {
      const { data } = await apiClient.get<{ moves: MoveAnalysisResult[] }>(
        `/games/${gameId}/moves`,
        { headers: { 'Cache-Control': 'no-cache' }, params: { limit: 500 } }
      )
      return data.moves
    },
    enabled: !!gameId,
    refetchInterval: isAnalyzing ? 8000 : false,
  })
}
