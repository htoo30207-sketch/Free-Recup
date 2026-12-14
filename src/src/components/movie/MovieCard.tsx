
import { Link } from 'react-router-dom'
import { Star, Heart, Play } from 'lucide-react'
import type { Movie } from '../../types/movie'
import { useAppContext } from '../../context/AppContext'

interface MovieCardProps {
  movie: Movie
}

export function MovieCard({ movie }: MovieCardProps) {
  const { isFavorite, toggleFavorite } = useAppContext()
  const favorite = isFavorite(movie.id)

  return (
    <article className="group min-w-0">
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-cine-card">
        <Link
          to={`/movie/${movie.id}`}
          aria-label={`View ${movie.title}`}
          className="block h-full w-full"
        >
          <img
            src={movie.poster}
            alt={movie.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10 opacity-80" />

          <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-lg bg-black/70 px-2 py-1 text-xs font-semibold text-yellow-400">
            <Star className="h-3.5 w-3.5 fill-current" />
            {movie.rating.toFixed(1)}
          </div>

          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cine-primary text-white shadow-lg">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>
          </div>
        </Link>

        <button
          type="button"
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
          aria-pressed={favorite}
          onClick={() => toggleFavorite(movie.id)}
          className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-cine-primary"
        >
          <Heart
            className={`h-4 w-4 ${
              favorite ? 'fill-red-500 text-red-500' : ''
            }`}
          />
        </button>

        {movie.status === 'ongoing' && (
          <span className="absolute left-2 top-2 rounded-md bg-cine-primary px-2 py-1 text-[10px] font-bold text-white">
            ONGOING
          </span>
        )}
      </div>

      <div className="mt-3 space-y-1">
        <Link
          to={`/movie/${movie.id}`}
          className="block truncate text-sm font-bold text-cine-text transition-colors hover:text-cine-secondary"
        >
          {movie.title}
        </Link>

        <div className="flex items-center justify-between gap-2 text-xs text-cine-muted">
          <span>{movie.releaseYear}</span>
          <span className="truncate">
            {movie.genres.slice(0, 2).join(' • ')}
          </span>
        </div>
      </div>
    </article>
  )
}
