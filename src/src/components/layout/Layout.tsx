import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { BottomNav } from './BottomNav'

export function Layout() {
  return (
    <div className="min-h-screen bg-[#090b12] text-white">
      <Header />

      <main className="min-h-[calc(100vh-64px)] pb-20 md:pb-8">
        <Outlet />
      </main>

      <BottomNav />
    </div>
  )
}
