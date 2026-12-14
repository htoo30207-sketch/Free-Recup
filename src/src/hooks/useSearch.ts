import { useMemo, useState } from 'react'
import type { Movie, MovieFilter } from '../types/movie'

interface UseSearchResult {
  query: string
  setQuery: (value: string) => void
  filters: MovieFilter
  setFilters: (value: MovieFilter) => void
  results: Movie[]
  clearSearch: () => void
}

export function useSearch(movies: Movie[]): UseSearchResult {
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState<MovieFilter>({})

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return movies
      .filter((movie) => {
        const matchesQuery =
          !normalizedQuery ||
          movie.title.toLowerCase().includes(normalizedQuery) ||
          movie.originalTitle?.toLowerCase().includes(normalizedQuery) ||
          movie.description.toLowerCase().includes(normalizedQuery)

        const matchesFilterQuery =
          !filters.query ||
          movie.title.toLowerCase().includes(filters.query.toLowerCase())

        const matchesGenre =
          !filters.genre || movie.genres.includes(filters.genre)

        const matchesYear =
          !filters.year || movie.releaseYear === filters.year

        const matchesStatus =
          !filters.status || movie.status === filters.status

        return Boolean(
          matchesQuery &&
          matchesFilterQuery &&
          matchesGenre &&
          matchesYear &&
          matchesStatus
        )
      })
      .sort((a, b) => {
        if (filters.sortBy === 'rating') {
          return b.rating - a.rating
        }

        if (filters.sortBy === 'latest') {
          return b.releaseYear - a.releaseYear
        }

        if (filters.sortBy === 'popular') {
          return Number(Boolean(b.trending)) - Number(Boolean(a.trending))
        }

        return 0
      })
  }, [movies, query, filters])

  function clearSearch() {
    setQuery('')
    setFilters({})
  }

  return {
    query,
    setQuery,
    filters,
    setFilters,
    results,
    clearSearch,
  }
}
