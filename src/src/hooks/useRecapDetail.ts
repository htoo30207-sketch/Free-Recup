import { useEffect, useState } from 'react'
import type { Recap } from '../types/recap'

interface UseRecapDetailResult {
  recap: Recap | null
  episodes: Recap[]
  loading: boolean
  error: string | null
}

export function useRecapDetail(recapId: string): UseRecapDetailResult {
  const [recap, setRecap] = useState<Recap | null>(null)
  const [episodes, setEpisodes] = useState<Recap[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!recapId) {
      setRecap(null)
      setEpisodes([])
      setLoading(false)
      setError(null)
      return
    }

    const controller = new AbortController()

    async function loadRecaps() {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch('/data/recaps.json', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Unable to load recap episodes.')
        }

        const data: unknown = await response.json()

        if (!Array.isArray(data)) {
          throw new Error('Invalid recap data format.')
        }

        const allRecaps = data as Recap[]
        const selected = allRecaps.find(
          (item) => item.id === recapId
        )

        setRecap(selected ?? null)

        setEpisodes(
          selected
            ? allRecaps
                .filter((item) => item.movieId === selected.movieId)
                .sort((a, b) => a.episodeNumber - b.episodeNumber)
            : []
        )
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return

        setError(
          err instanceof Error
            ? err.message
            : 'Something went wrong while loading recaps.'
        )
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadRecaps()

    return () => controller.abort()
  }, [recapId])

  return { recap, episodes, loading, error }
}
