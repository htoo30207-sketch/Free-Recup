import { Link } from 'react-router-dom'
import { Play, Star, Info } from 'lucide-react'
import type { Movie } from '../../types/movie'

interface MovieHeroProps {
  movie: Movie
}

export function MovieHero({ movie }: MovieHeroProps) {
  return (
    <section className="relative min-h-[420px] overflow-hidden rounded-2xl bg-cine-card sm:min-h-[500px]">
      <img
        src={movie.backdrop || movie.poster}
        alt={movie.title}
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#090b12] via-[#090b12]/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#090b12] via-transparent to-black/20" />

      <div className="relative z-10 flex min-h-[420px] max-w-2xl flex-col justify-end p-6 sm:min-h-[500px] sm:p-10">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {movie.featured && (
            <span className="rounded-md bg-cine-primary px-3 py-1 text-xs font-bold text-white">
              FEATURED
            </span>
          )}
          <span className="flex items-center gap-1 text-sm font-semibold text-yellow-400">
            <Star className="h-4 w-4 fill-current" />
            {movie.rating.toFixed(1)}
          </span>
          <span className="text-sm text-white/70">
            {movie.releaseYear}
          </span>
        </div>

        <h1 className="mb-3 text-3xl font-extrabold text-white sm:text-5xl">
          {movie.title}
        </h1>

        <p className="mb-5 line-clamp-3 text-sm leading-7 text-white/75 sm:text-base">
          {movie.description}
        </p>

        <div className="mb-6 flex flex-wrap gap-2">
          {movie.genres.slice(0, 4).map((genre) => (
            <span
              key={genre}
              className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/80"
            >
              {genre}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to={`/watch/${movie.id}`}
            className="inline-flex items-center gap-2 rounded-xl bg-cine-primary px-5 py-3 text-sm font-bold text-white transition hover:bg-violet-500"
          >
            <Play className="h-4 w-4 fill-current" />
            Watch Recap
          </Link>

          <Link
            to={`/movie/${movie.id}`}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
          >
            <Info className="h-4 w-4" />
            More Info
          </Link>
        </div>
      </div>
    </section>
  )
                                        }
