import { useMemo } from 'react'
import { Heart, Film, Trash2 } from 'lucide-react'
import { MovieGrid } from '../../components/movie/MovieGrid'
import { useMovies } from '../../hooks/useMovies'
import { useAppContext } from '../../context/AppContext'

export function ProfilePage() {
  const { movies, loading, error } = useMovies()
  const { favorites, clearFavorites } = useAppContext()

  const favoriteMovies = useMemo(
    () => movies.filter((movie) => favorites.includes(movie.id)),
    [movies, favorites]
  )

  function handleClearFavorites() {
    if (favorites.length === 0) return

    const confirmed = window.confirm(
      'Remove all movies from My List?'
    )

    if (confirmed) clearFavorites()
  }

  return (
    <div className="container-app space-y-8 pb-12">
      <header className="rounded-2xl border border-white/10 bg-cine-surface p-6 sm:p-8">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cine-primary/20 text-cine-secondary">
          <Film size={28} />
        </div>

        <h1 className="text-3xl font-extrabold text-cine-text">
          My Collection
        </h1>

        <p className="mt-2 text-sm text-cine-muted">
          Your saved movies and favorite recaps in one place.
        </p>

        <div className="mt-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cine-primary/20 text-cine-secondary">
            <Heart size={20} />
          </div>

          <div>
            <p className="text-xl font-extrabold text-white">
              {favorites.length}
            </p>
            <p className="text-xs text-cine-muted">
              Saved Movies
            </p>
          </div>
        </div>
      </header>

      <section>
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-cine-text">
              My List
            </h2>
            <p className="mt-1 text-xs text-cine-muted">
              Movies you have saved.
            </p>
          </div>

          {favorites.length > 0 && (
            <button
              type="button"
              onClick={handleClearFavorites}
              className="flex items-center gap-2 rounded-lg border border-red-500/20 px-3 py-2 text-xs font-semibold text-red-400 hover:bg-red-500/10"
            >
              <Trash2 size={15} />
              Clear All
            </button>
          )}
        </div>

        {!loading && !error && favoriteMovies.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 bg-cine-surface px-5 py-12 text-center">
            <Heart className="mx-auto mb-3 h-10 w-10 text-cine-muted" />
            <h3 className="font-bold text-cine-text">
              Your list is empty
            </h3>
            <p className="mt-2 text-sm text-cine-muted">
              Add movies to My List by tapping the heart icon.
            </p>
          </div>
        ) : (
          <MovieGrid
            movies={favoriteMovies}
            loading={loading}
            error={error}
            emptyMessage="Your list is empty."
          />
        )}
      </section>
    </div>
  )
      }
