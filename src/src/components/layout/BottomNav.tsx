
import { NavLink } from 'react-router-dom'
import { Home, Search, Bookmark, UserRound } from 'lucide-react'

const items = [
  { label: 'Home', path: '/', icon: Home, end: true },
  { label: 'Search', path: '/search', icon: Search, end: false },
  { label: 'My List', path: '/profile', icon: Bookmark, end: false },
  { label: 'Profile', path: '/profile', icon: UserRound, end: false },
]

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-[#090b12]/95 px-3 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-around">
        {items.map(({ label, path, icon: Icon, end }) => (
          <NavLink
            key={label}
            to={path}
            end={end}
            className={({ isActive }) =>
              `flex min-w-[60px] flex-col items-center gap-1 rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                isActive
                  ? 'text-cine-primary'
                  : 'text-cine-muted hover:text-white'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
