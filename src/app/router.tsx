import { createBrowserRouter } from 'react-router'
import { HomePage } from '../features/home/pages/HomePage'
import { Layout } from './Layout'
import { NotFoundPage } from './NotFoundPage'

// 화면은 화면 ID의 도메인 폴더(features/{도메인}/pages)에 두고 여기서 경로만 연결한다.
export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
