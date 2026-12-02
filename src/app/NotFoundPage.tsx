import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <section>
      <h1 className="text-xl font-bold">페이지를 찾을 수 없어요</h1>
      <Link to="/" className="mt-4 inline-block text-sm underline">
        홈으로
      </Link>
    </section>
  )
}
