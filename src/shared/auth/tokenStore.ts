import { create } from 'zustand'

// Access Token은 메모리에만 둔다. 새로고침하면 재발급(A-AUTH-002)으로 복구한다.
type TokenState = {
  accessToken: string | null
  setAccessToken: (token: string) => void
  clearAccessToken: () => void
}

export const useTokenStore = create<TokenState>((set) => ({
  accessToken: null,
  setAccessToken: (token) => set({ accessToken: token }),
  clearAccessToken: () => set({ accessToken: null }),
}))
