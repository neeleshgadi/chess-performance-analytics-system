import { useMutation } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface AnalyzePgnRequest {
  pgn: string
}

export interface AnalyzePgnResponse {
  gameId: string
  message: string
}

export function useAnalyzePgn() {
  return useMutation<AnalyzePgnResponse, Error, AnalyzePgnRequest>({
    mutationFn: async request => {
      const { data } = await apiClient.post<AnalyzePgnResponse>(
        '/games/analyze-pgn',
        request
      )
      return data
    },
  })
}
