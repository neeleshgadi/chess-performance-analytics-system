import { useMutation } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface AnalyzeUserResult {
  userId: string
  username: string
  gamesQueued: number
  message: string
}

export function useAnalyzeUser() {
  return useMutation<
    AnalyzeUserResult,
    Error,
    {
      username: string
      timeControls?: string[]
      dateRange?: { start?: string; end?: string }
    }
  >({
    mutationFn: async request => {
      const { data } = await apiClient.post<AnalyzeUserResult>(
        '/users/analyze',
        request
      )
      return data
    },
  })
}
