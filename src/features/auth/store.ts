import { create } from 'zustand'

// 로그인 모달(S-AUTH-001) 열림 상태
type AuthState = {
  isLoginModalOpen: boolean
  openLoginModal: () => void
  closeLoginModal: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoginModalOpen: false,
  openLoginModal: () => set({ isLoginModalOpen: true }),
  closeLoginModal: () => set({ isLoginModalOpen: false }),
}))
