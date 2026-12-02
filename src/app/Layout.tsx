import { Link, Outlet } from 'react-router'
import { useAuthStore } from '../features/auth/store'
import { useTokenStore } from '../shared/auth/tokenStore'

// 공통 레이아웃: 헤더·푸터 (04. 화면 정의서·UI 기준)
export function Layout() {
  const isLoggedIn = useTokenStore((state) => state.accessToken !== null)
  const openLoginModal = useAuthStore((state) => state.openLoginModal)

  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900">
      <header className="border-b border-gray-200">
        <nav className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-3">
          <Link to="/" className="text-lg font-bold">
            TripPaw
          </Link>
          <Link to="/places" className="text-sm">
            장소 찾기
          </Link>
          <Link to="/trip-plans/new" className="text-sm">
            여행 계획 만들기
          </Link>
          <div className="ml-auto">
            {isLoggedIn ? (
              <Link to="/mypage" className="text-sm">
                마이페이지
              </Link>
            ) : (
              <button type="button" className="text-sm" onClick={openLoginModal}>
                로그인
              </button>
            )}
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
        <Outlet />
      </main>

      <footer className="border-t border-gray-200 px-4 py-4 text-center text-xs text-gray-500">
        장소 정보 자료 제공: 한국관광공사
      </footer>
    </div>
  )
}
