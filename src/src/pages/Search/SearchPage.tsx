import { useMemo, useState } from 'react'
import { Search as SearchIcon } from 'lucide-react'
import { SearchBar } from '../../components/search/SearchBar'
import { FilterChips } from '../../components/search/FilterChips'
import { MovieGrid } from '../../components/movie/MovieGrid'
import { useMovies } from '../../hooks/useMovies'
import { MOVIE_GENRES } from '../../utils/constants'

export function SearchPage() {
  const [query, setQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('')
  const { movies, loading, error } = useMovies()

  const filteredMovies = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return movies.filter((movie) => {
      const matchesQuery =
        !normalizedQuery ||
        movie.title.toLowerCase().includes(normalizedQuery) ||
        movie.originalTitle?.toLowerCase().includes(normalizedQuery) ||
        movie.description.toLowerCase().includes(normalizedQuery)

      const matchesGenre =
        !selectedGenre || movie.genres.includes(selectedGenre)

      return Boolean(matchesQuery && matchesGenre)
    })
  }, [movies, query, selectedGenre])

  return (
    <div className="container-app space-y-7 pb-12">
      <header>
        <div className="mb-2 flex items-center gap-2 text-cine-secondary">
          <SearchIcon size={20} />
          <span className="text-xs font-bold uppercase tracking-wider">
            Discover
          </span>
        </div>

        <h1 className="text-3xl font-extrabold text-cine-text">
          Search Movies
        </h1>

        <p className="mt-2 text-sm text-cine-muted">
          Find your next movie recap to watch.
        </p>
      </header>

      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search by movie title..."
      />

      <section className="space-y-3">
        <h2 className="text-sm font-bold text-cine-text">
          Browse by Genre
        </h2>

        <FilterChips
          options={MOVIE_GENRES}
          selected={selectedGenre}
          onChange={setSelectedGenre}
        />
      </section>

      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-cine-text">
            {query || selectedGenre ? 'Search Results' : 'All Movies'}
          </h2>

          <span className="text-xs text-cine-muted">
            {filteredMovies.length} movies
          </span>
        </div>

        <MovieGrid
          movies={filteredMovies}
          loading={loading}
          error={error}
          emptyMessage="No movies match your search. Try another title or genre."
        />
      </section>
    </div>
  )
}
