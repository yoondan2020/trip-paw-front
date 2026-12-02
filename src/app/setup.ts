import { useAuthStore } from '../features/auth/store'
import { setAuthRequiredHandler } from '../shared/api/client'

// 공통 API 클라이언트와 도메인 기능을 연결한다.
export function setupApp() {
  setAuthRequiredHandler(() => useAuthStore.getState().openLoginModal())
}
