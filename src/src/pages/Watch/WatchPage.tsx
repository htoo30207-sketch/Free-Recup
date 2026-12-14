import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Calendar, Eye } from 'lucide-react'
import { useRecapDetail } from '../../hooks/useRecapDetail'
import { RecapPlayer } from '../../components/movie/RecapPlayer'
import { EpisodeList } from '../../components/movie/EpisodeList'
import { Loader } from '../../components/common/Loader'
import { ErrorMessage } from '../../components/common/ErrorMessage'
import { formatDate, formatViews } from '../../utils/formatters'

export function WatchPage() {
  const { id } = useParams<{ id: string }>()
  const { recap, episodes, loading, error } = useRecapDetail(id ?? '')

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} />

  if (!recap) {
    return (
      <div className="container-app py-16 text-center">
        <h2 className="mb-3 text-xl font-bold text-white">
          Recap Not Found
        </h2>
        <Link to="/" className="text-sm text-cine-secondary">
          Back to Home
        </Link>
      </div>
    )
  }

  return (
    <div className="container-app space-y-8 pb-12">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-cine-muted hover:text-white"
      >
        <ArrowLeft size={18} />
        Back to Home
      </Link>

      <section className="space-y-4">
        <RecapPlayer
          videoUrl={recap.videoUrl}
          poster={recap.thumbnail}
          title={recap.title}
        />

        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-cine-secondary">
            Episode {recap.episodeNumber}
          </p>

          <h1 className="text-2xl font-extrabold text-cine-text sm:text-3xl">
            {recap.title}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-cine-muted">
            <span className="flex items-center gap-1">
              <Eye size={15} />
              {formatViews(recap.views)} views
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={15} />
              {formatDate(recap.releaseDate)}
            </span>
          </div>

          <p className="mt-4 text-sm leading-7 text-cine-muted">
            {recap.description}
          </p>
        </div>
      </section>

      <section>
        <h2 className="mb-5 text-xl font-extrabold text-cine-text">
          More Episodes
        </h2>

        <EpisodeList
          episodes={episodes}
          activeEpisodeId={recap.id}
        />
      </section>
    </div>
  )
}
