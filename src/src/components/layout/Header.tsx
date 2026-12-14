import { Link, NavLink } from 'react-router-dom'
import { Search, Bookmark, Clapperboard } from 'lucide-react'

const navigationItems = [
  { label: 'Home', path: '/' },
  { label: 'Search', path: '/search' },
  { label: 'My List', path: '/profile' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090b12]/90 backdrop-blur-xl">
      <div className="container-app flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600">
            <Clapperboard size={23} className="text-white" />
          </div>

          <span className="text-xl font-extrabold tracking-tight text-white">
            Free <span className="text-purple-400">Recup</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-purple-400'
                    : 'text-slate-300 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/search"
            aria-label="Search movies"
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <Search size={21} />
          </Link>

          <Link
            to="/profile"
            aria-label="My List"
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <Bookmark size={21} />
          </Link>
        </div>
      </div>
    </header>
  )
}
