import type { Movie } from '../../types/movie'
import { MovieCard } from './MovieCard'
import { MovieGridSkeleton } from '../common/Skeleton'
import { ErrorMessage } from '../common/ErrorMessage'

interface MovieGridProps {
  movies: Movie[]
  loading?: boolean
  error?: string | null
  emptyMessage?: string
}

export function MovieGrid({
  movies,
  loading = false,
  error = null,
  emptyMessage = 'No movies found.',
}: MovieGridProps) {
  if (loading) {
    return <MovieGridSkeleton count={8} />
  }

  if (error) {
    return <ErrorMessage message={error} />
  }

  if (movies.length === 0) {
    return (
      <div className="flex min-h-40 items-center justify-center rounded-2xl border border-white/10 bg-cine-surface px-4 text-center">
        <p className="text-sm text-cine-muted">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}
