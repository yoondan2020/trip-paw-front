import { beforeEach, describe, expect, it } from 'vitest'
import { useTokenStore } from './tokenStore'

describe('tokenStore', () => {
  beforeEach(() => useTokenStore.getState().clearAccessToken())

  it('Access Token을 저장하고 지운다', () => {
    useTokenStore.getState().setAccessToken('token-1')
    expect(useTokenStore.getState().accessToken).toBe('token-1')

    useTokenStore.getState().clearAccessToken()
    expect(useTokenStore.getState().accessToken).toBeNull()
  })
})
