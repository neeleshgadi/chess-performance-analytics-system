import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface BatchAnalyzeResponse {
  queued: number
  skipped: number
  gameIds: string[]
}

export function useBatchAnalyze() {
  const queryClient = useQueryClient()

  return useMutation<BatchAnalyzeResponse, Error, { gameIds: string[] }>({
    mutationFn: async ({ gameIds }) => {
      const { data } = await apiClient.post<BatchAnalyzeResponse>(
        '/games/batch-analyze',
        { gameIds }
      )
      return data
    },
    onSuccess: (_, { gameIds }) => {
      // Invalidate both the game list and the specific game details
      queryClient.invalidateQueries({ queryKey: ['userGames'] })
      gameIds.forEach(gameId => {
        queryClient.invalidateQueries({ queryKey: ['gameDetails', gameId] })
        queryClient.invalidateQueries({ queryKey: ['gameMoves', gameId] })
      })
    },
  })
}
