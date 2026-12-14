import { Link } from 'react-router-dom'
import { Play, Clock, Eye } from 'lucide-react'
import type { Recap } from '../../types/recap'
import { formatDuration, formatViews } from '../../utils/formatters'

interface EpisodeListProps {
  episodes: Recap[]
  activeEpisodeId?: string
}

export function EpisodeList({
  episodes,
  activeEpisodeId,
}: EpisodeListProps) {
  if (episodes.length === 0) {
    return (
      <div className="rounded-xl border border-white/10 bg-cine-surface p-6 text-center">
        <p className="text-sm text-cine-muted">
          No episodes available yet.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {episodes.map((episode) => {
        const active = episode.id === activeEpisodeId

        return (
          <Link
            key={episode.id}
            to={`/watch/${episode.id}`}
            className={`group flex gap-3 rounded-xl border p-3 transition ${
              active
                ? 'border-cine-primary bg-cine-primary/10'
                : 'border-white/10 bg-cine-surface hover:border-white/20'
            }`}
          >
            <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-lg bg-cine-card sm:h-24 sm:w-40">
              <img
                src={episode.thumbnail}
                alt={episode.title}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-white">
                <Play className="h-6 w-6 fill-current" />
              </span>
            </div>

            <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
              <span className="text-xs font-semibold text-cine-secondary">
                EPISODE {episode.episodeNumber}
              </span>

              <h3 className="line-clamp-2 text-sm font-bold text-cine-text">
                {episode.title}
              </h3>

              <div className="flex flex-wrap items-center gap-3 text-xs text-cine-muted">
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {formatDuration(episode.duration)}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="h-3.5 w-3.5" />
                  {formatViews(episode.views)}
                </span>
              </div>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
