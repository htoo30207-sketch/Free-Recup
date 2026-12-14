import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, Flame, Sparkles } from 'lucide-react'
import { MovieHero } from '../../components/movie/MovieHero'
import { MovieGrid } from '../../components/movie/MovieGrid'
import { useMovies } from '../../hooks/useMovies'

export function HomePage() {
  const { movies, loading, error } = useMovies()

  const featuredMovie = useMemo(
    () => movies.find((movie) => movie.featured) ?? movies[0],
    [movies]
  )

  const trendingMovies = useMemo(
    () => movies.filter((movie) => movie.trending),
    [movies]
  )

  const popularMovies = useMemo(
    () => [...movies].sort((a, b) => b.rating - a.rating),
    [movies]
  )

  return (
    <div className="container-app space-y-10 pb-10">
      {featuredMovie && !loading && (
        <MovieHero movie={featuredMovie} />
      )}

      <section>
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <div className="mb-1 flex items-center gap-2 text-cine-secondary">
              <Flame className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Trending Now
              </span>
            </div>
            <h2 className="text-xl font-extrabold text-cine-text sm:text-2xl">
              Trending Movies
            </h2>
          </div>

          <Link
            to="/search"
            className="flex shrink-0 items-center gap-1 text-xs font-semibold text-cine-secondary hover:text-white"
          >
            See All
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <MovieGrid
          movies={trendingMovies}
          loading={loading}
          error={error}
          emptyMessage="No trending movies available."
        />
      </section>

      <section>
        <div className="mb-5 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-cine-secondary" />
          <h2 className="text-xl font-extrabold text-cine-text sm:text-2xl">
            Popular Movies
          </h2>
        </div>

        <MovieGrid
          movies={popularMovies}
          loading={loading}
          error={error}
          emptyMessage="No movies available."
        />
      </section>
    </div>
  )
}
