import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface UserStatusResult {
  userId: string
  username: string
  status: {
    pending: number
    inProgress: number
    completed: number
    failed: number
    total: number
  }
}

export function useUserStatus(userId: string | undefined) {
  return useQuery<UserStatusResult>({
    queryKey: ['userStatus', userId],
    queryFn: async () => {
      const { data } = await apiClient.get<UserStatusResult>(
        `/users/${userId}/status`
      )
      return data
    },
    enabled: !!userId,
    refetchInterval: query => {
      const s = query.state.data?.status
      if (!s) return 3000
      // Keep polling while there are pending or in-progress games
      if (s.pending > 0 || s.inProgress > 0) return 3000
      return false
    },
  })
}
