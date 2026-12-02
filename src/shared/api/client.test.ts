import { AxiosError, type AxiosAdapter, type InternalAxiosRequestConfig } from 'axios'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useTokenStore } from '../auth/tokenStore'
import { apiClient, setAuthRequiredHandler } from './client'

type Handler = (config: InternalAxiosRequestConfig) => { status: number; data?: unknown }

// 네트워크 없이 응답을 흉내 내는 어댑터
function mockAdapter(handler: Handler): AxiosAdapter {
  return async (config) => {
    const { status, data } = handler(config)
    const response = { data, status, statusText: '', headers: {}, config }
    if (status >= 400) {
      throw new AxiosError('error', String(status), config, null, response)
    }
    return response
  }
}

describe('apiClient', () => {
  const originalAdapter = apiClient.defaults.adapter

  beforeEach(() => {
    useTokenStore.getState().clearAccessToken()
  })

  afterEach(() => {
    apiClient.defaults.adapter = originalAdapter
    setAuthRequiredHandler(() => {})
  })

  it('Access Token이 있으면 Authorization 헤더에 붙인다', async () => {
    useTokenStore.getState().setAccessToken('token-1')
    let header: unknown
    apiClient.defaults.adapter = mockAdapter((config) => {
      header = config.headers.get('Authorization')
      return { status: 200, data: {} }
    })

    await apiClient.get('/users/me')

    expect(header).toBe('Bearer token-1')
  })

  it('401이면 토큰을 재발급하고 원래 요청을 한 번 다시 보낸다', async () => {
    useTokenStore.getState().setAccessToken('expired')
    const calls: string[] = []
    apiClient.defaults.adapter = mockAdapter((config) => {
      calls.push(`${config.url} ${config.headers.get('Authorization') ?? ''}`)
      if (config.url === '/auth/refresh') {
        return { status: 200, data: { accessToken: 'fresh', expiresIn: 3600 } }
      }
      return config.headers.get('Authorization') === 'Bearer fresh'
        ? { status: 200, data: { ok: true } }
        : { status: 401 }
    })

    const response = await apiClient.get('/trip-plans')

    expect(response.data).toEqual({ ok: true })
    expect(useTokenStore.getState().accessToken).toBe('fresh')
    expect(calls).toEqual([
      '/trip-plans Bearer expired',
      '/auth/refresh Bearer expired',
      '/trip-plans Bearer fresh',
    ])
  })

  it('재발급도 실패하면 토큰을 지우고 로그인 요청 동작을 부른다', async () => {
    useTokenStore.getState().setAccessToken('expired')
    const onAuthRequired = vi.fn()
    setAuthRequiredHandler(onAuthRequired)
    apiClient.defaults.adapter = mockAdapter(() => ({ status: 401 }))

    await expect(apiClient.get('/trip-plans')).rejects.toBeInstanceOf(AxiosError)

    expect(useTokenStore.getState().accessToken).toBeNull()
    expect(onAuthRequired).toHaveBeenCalledOnce()
  })
})
