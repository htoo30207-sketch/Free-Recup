
import { Link, NavLink } from 'react-router-dom'
import { Clapperboard, Search, UserRound } from 'lucide-react'

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#090b12]/90 backdrop-blur-xl">
      <div className="container-app flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cine-primary">
            <Clapperboard className="h-5 w-5 text-white" />
          </div>

          <span className="text-xl font-extrabold tracking-tight text-white">
            Cine<span className="text-cine-primary">Verse</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `text-sm font-semibold transition-colors ${
                isActive ? 'text-cine-primary' : 'text-cine-muted hover:text-white'
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/search"
            className={({ isActive }) =>
              `text-sm font-semibold transition-colors ${
                isActive ? 'text-cine-primary' : 'text-cine-muted hover:text-white'
              }`
            }
          >
            Explore
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `text-sm font-semibold transition-colors ${
                isActive ? 'text-cine-primary' : 'text-cine-muted hover:text-white'
              }`
            }
          >
            My List
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/search"
            aria-label="Search movies"
            className="flex h-10 w-10 items-center justify-center rounded-full text-cine-muted transition-colors hover:bg-cine-card hover:text-white"
          >
            <Search className="h-5 w-5" />
          </Link>

          <Link
            to="/profile"
            aria-label="My profile"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-cine-card text-white transition-colors hover:bg-cine-primary"
          >
            <UserRound className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </header>
  )
}
