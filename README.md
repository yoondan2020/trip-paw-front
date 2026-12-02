# trip-paw-front

TripPaw 웹 프론트엔드 — 반려동물 동반 여행 계획 서비스

## 기술 스택

- React + Vite + TypeScript(strict)
- Tailwind CSS, Zustand + axios, React Router, dnd-kit
- ESLint + Prettier, Vitest

설계 기준은 노션 "02. 기술 스택·시스템 아키텍처", "03. 프로젝트 구조·개발 환경", "06. Git·코딩 규칙"을 따른다.

## 로컬 실행

```bash
cp .env.example .env.local   # 필요하면 VITE_DEV_PROXY_TARGET 수정
npm install
npm run dev
```

- 개발 서버는 `/api`, `/oauth2`, `/login/oauth2` 요청을 로컬 백엔드(기본 `http://localhost:8080`)로 넘긴다.

## 명령

| 명령                              | 내용                 |
| --------------------------------- | -------------------- |
| `npm run dev`                     | 개발 서버            |
| `npm run build`                   | 타입 검사 + 빌드     |
| `npm run lint`                    | ESLint               |
| `npm run format` / `format:check` | Prettier 적용 / 검사 |
| `npm test`                        | Vitest               |
