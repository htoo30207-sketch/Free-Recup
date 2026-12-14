import { useEffect, useState } from 'react'
import type { Movie } from '../types/movie'

interface UseMoviesResult {
  movies: Movie[]
  loading: boolean
  error: string | null
}

export function useMovies(): UseMoviesResult {
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadMovies() {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch('/data/movies.json', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Unable to load movies.')
        }

        const data: unknown = await response.json()

        if (!Array.isArray(data)) {
          throw new Error('Invalid movie data format.')
        }

        setMovies(data as Movie[])
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return

        setError(
          err instanceof Error
            ? err.message
            : 'Something went wrong while loading movies.'
        )
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadMovies()

    return () => controller.abort()
  }, [])

  return { movies, loading, error }
}
