import { Search, X } from 'lucide-react'
import { useState } from 'react'

interface SearchBarProps {
  value?: string
  onChange: (value: string) => void
  placeholder?: string
  onSubmit?: () => void
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search movies...',
  onSubmit,
}: SearchBarProps) {
  const [internalValue, setInternalValue] = useState('')
  const controlled = value !== undefined
  const searchValue = controlled ? value : internalValue

  function updateValue(nextValue: string) {
    if (!controlled) {
      setInternalValue(nextValue)
    }
    onChange(nextValue)
  }

  function clearSearch() {
    updateValue('')
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit?.()
      }}
      className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-cine-surface px-4 py-3 transition focus-within:border-cine-primary"
    >
      <Search className="h-5 w-5 shrink-0 text-cine-muted" />

      <input
        type="search"
        value={searchValue}
        onChange={(event) => updateValue(event.target.value)}
        placeholder={placeholder}
        aria-label="Search movies"
        className="min-w-0 flex-1 bg-transparent text-sm text-cine-text outline-none placeholder:text-cine-muted"
      />

      {searchValue && (
        <button
          type="button"
          onClick={clearSearch}
          aria-label="Clear search"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-cine-muted hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </form>
  )
}
