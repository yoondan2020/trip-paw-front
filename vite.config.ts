import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { loadEnv } from 'vite'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const target = env.VITE_DEV_PROXY_TARGET || 'http://localhost:8080'
  // 운영·스테이징의 Vercel rewrites와 같은 경로를 로컬 백엔드로 넘긴다(05. API·외부 연동 명세).
  const proxy = Object.fromEntries(
    ['/api', '/oauth2', '/login/oauth2'].map((path) => [path, { target, changeOrigin: false }]),
  )

  return {
    plugins: [react(), tailwindcss()],
    server: { proxy },
    test: {
      environment: 'jsdom',
    },
  }
})
