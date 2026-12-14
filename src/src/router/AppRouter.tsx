
import { Routes, Route } from 'react-router-dom'
import { Layout } from '../components/layout/Layout'
import { HomePage } from '../pages/Home/HomePage'
import { MovieDetailPage } from '../pages/Detail/MovieDetailPage'
import { SearchPage } from '../pages/Search/SearchPage'
import { WatchPage } from '../pages/Watch/WatchPage'
import { ProfilePage } from '../pages/Profile/ProfilePage'

export function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/movie/:id" element={<MovieDetailPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/watch/:id" element={<WatchPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  )
}
