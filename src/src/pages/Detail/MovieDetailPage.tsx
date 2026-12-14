import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Clock, Star, Play, Heart } from 'lucide-react'
import { useMovieDetail } from '../../hooks/useMovieDetail'
import { useAppContext } from '../../context/AppContext'
import { formatDuration } from '../../utils/formatters'
import { Loader } from '../../components/common/Loader'
import { ErrorMessage } from '../../components/common/ErrorMessage'

export function MovieDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { movie, loading, error } = useMovieDetail(id ?? '')
  const { isFavorite, toggleFavorite } = useAppContext()

  if (loading) {
    return <Loader />
  }

  if (error) {
    return <ErrorMessage message={error} />
  }

  if (!movie) {
    return (
      <div className="container-app py-16 text-center">
        <h2 className="mb-3 text-xl font-bold text-white">
          Movie Not Found
        </h2>
        <Link to="/" className="text-sm text-cine-secondary">
          Back to Home
        </Link>
      </div>
    )
  }

  const favorite = isFavorite(movie.id)

  return (
    <div className="container-app space-y-8 pb-12">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-cine-muted hover:text-white"
      >
        <ArrowLeft size={18} />
        Back
      </Link>

      <section className="relative min-h-[280px] overflow-hidden rounded-2xl bg-cine-card sm:min-h-[400px]">
        <img
          src={movie.backdrop || movie.poster}
          alt={movie.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090b12] via-black/50 to-transparent" />
        <div className="relative flex min-h-[280px] flex-col justify-end p-6 sm:min-h-[400px] sm:p-10">
          <h1 className="max-w-3xl text-3xl font-extrabold text-white sm:text-5xl">
            {movie.title}
          </h1>
          {movie.originalTitle && (
            <p className="mt-2 text-sm text-white/70">
              {movie.originalTitle}
            </p>
          )}
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-[220px_1fr]">
        <div>
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-full rounded-xl object-cover shadow-xl"
          />
        </div>

        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-4 text-sm text-cine-muted">
            <span className="flex items-center gap-1 text-yellow-400">
              <Star size={16} className="fill-current" />
              {movie.rating.toFixed(1)}
            </span>
            <span>{movie.releaseYear}</span>
            <span className="flex items-center gap-1">
              <Clock size={16} />
              {formatDuration(movie.duration)}
            </span>
            <span>{movie.country}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {movie.genres.map((genre) => (
              <span
                key={genre}
                className="rounded-full border border-white/10 bg-cine-surface px-3 py-1 text-xs text-cine-muted"
              >
                {genre}
              </span>
            ))}
          </div>

          <p className="text-sm leading-7 text-cine-muted">
            {movie.description}
          </p>

          <div className="flex flex-wrap gap-3">
            {movie.recapIds.length > 0 && (
              <Link
                to={`/watch/${movie.recapIds[0]}`}
                className="inline-flex items-center gap-2 rounded-xl bg-cine-primary px-5 py-3 text-sm font-bold text-white hover:bg-violet-500"
              >
                <Play size={17} className="fill-current" />
                Watch Recap
              </Link>
            )}

            <button
              type="button"
              onClick={() => toggleFavorite(movie.id)}
              aria-pressed={favorite}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-cine-surface px-5 py-3 text-sm font-bold text-white hover:border-cine-primary"
            >
              <Heart
                size={17}
                className={favorite ? 'fill-red-500 text-red-500' : ''}
              />
              {favorite ? 'Saved' : 'Add to My List'}
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
