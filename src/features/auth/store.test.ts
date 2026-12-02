import { beforeEach, describe, expect, it } from 'vitest'
import { useAuthStore } from './store'

describe('auth store', () => {
  beforeEach(() => useAuthStore.getState().closeLoginModal())

  it('로그인 모달을 열고 닫는다', () => {
    useAuthStore.getState().openLoginModal()
    expect(useAuthStore.getState().isLoginModalOpen).toBe(true)

    useAuthStore.getState().closeLoginModal()
    expect(useAuthStore.getState().isLoginModalOpen).toBe(false)
  })
})
