import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { useTokenStore } from '../auth/tokenStore'
import type { RefreshTokenResponse } from '../auth/types'

const REFRESH_PATH = '/auth/refresh'

export const apiClient = axios.create({
  // 프론트와 API가 같은 주소라 상대 경로를 쓴다(02. 기술 스택·시스템 아키텍처).
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  // Refresh Token 쿠키를 함께 보낸다.
  withCredentials: true,
})

// 재발급까지 실패했을 때 할 일. 공통 폴더가 도메인을 참조하지 않도록 app에서 등록한다.
let onAuthRequired: () => void = () => {}

export function setAuthRequiredHandler(handler: () => void) {
  onAuthRequired = handler
}

apiClient.interceptors.request.use((config) => {
  const token = useTokenStore.getState().accessToken
  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`)
  }
  return config
})

// 동시에 여러 요청이 401을 받아도 재발급은 한 번만 한다.
let refreshing: Promise<string> | null = null

export function refreshAccessToken(): Promise<string> {
  refreshing ??= apiClient
    .post<RefreshTokenResponse>(REFRESH_PATH)
    .then((response) => {
      useTokenStore.getState().setAccessToken(response.data.accessToken)
      return response.data.accessToken
    })
    .finally(() => {
      refreshing = null
    })
  return refreshing
}

type RetriableConfig = InternalAxiosRequestConfig & { _retried?: boolean }

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const config = error.config as RetriableConfig | undefined
    const isRefreshCall = config?.url === REFRESH_PATH

    if (error.response?.status !== 401 || !config || isRefreshCall || config._retried) {
      if (isRefreshCall) {
        useTokenStore.getState().clearAccessToken()
      }
      throw error
    }

    // 401이면 한 번만 재발급 후 다시 요청하고, 실패하면 로그인을 요청한다(F-AUTH-002).
    config._retried = true
    try {
      await refreshAccessToken()
    } catch {
      onAuthRequired()
      throw error
    }
    return apiClient(config)
  },
)
