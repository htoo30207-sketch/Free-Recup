
import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { BottomNav } from './BottomNav'

export function Layout() {
  return (
    <div className="min-h-screen bg-cine-bg text-cine-text">
      <Header />

      <main className="container-app min-h-[calc(100vh-64px)] pb-24 md:pb-10">
        <Outlet />
      </main>

      <BottomNav />
    </div>
  )
}
