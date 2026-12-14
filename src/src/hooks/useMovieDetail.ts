import { useEffect, useState } from 'react'
import type { Movie } from '../types/movie'

interface UseMovieDetailResult {
  movie: Movie | null
  loading: boolean
  error: string | null
}

export function useMovieDetail(movieId: string): UseMovieDetailResult {
  const [movie, setMovie] = useState<Movie | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!movieId) {
      setMovie(null)
      setLoading(false)
      setError(null)
      return
    }

    const controller = new AbortController()

    async function loadMovie() {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch('/data/movies.json', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Unable to load movie details.')
        }

        const data: unknown = await response.json()

        if (!Array.isArray(data)) {
          throw new Error('Invalid movie data format.')
        }

        const found = (data as Movie[]).find(
          (item) => item.id === movieId
        )

        setMovie(found ?? null)
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return

        setError(
          err instanceof Error
            ? err.message
            : 'Something went wrong while loading movie details.'
        )
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadMovie()

    return () => controller.abort()
  }, [movieId])

  return { movie, loading, error }
}
