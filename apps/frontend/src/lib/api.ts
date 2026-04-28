import axios, { AxiosError } from 'axios'
import type { ApiError } from '@chess-analytics/shared-types'

const BASE_URL = import.meta.env.VITE_API_URL ?? '/api'

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

// Transform API error responses into a consistent shape
apiClient.interceptors.response.use(
  response => response,
  (error: AxiosError<{ error?: ApiError; message?: string }>) => {
    const apiError: ApiError = error.response?.data?.error ?? {
      code: String(error.response?.status ?? 'NETWORK_ERROR'),
      message:
        error.response?.data?.message ??
        error.message ??
        'An unexpected error occurred',
    }
    return Promise.reject(apiError)
  }
)
