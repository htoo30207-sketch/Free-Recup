interface FilterChipsProps {
  options: string[]
  selected: string
  onChange: (value: string) => void
  allLabel?: string
}

export function FilterChips({
  options,
  selected,
  onChange,
  allLabel = 'All',
}: FilterChipsProps) {
  const filters = [allLabel, ...options]

  return (
    <div
      className="flex gap-2 overflow-x-auto pb-2"
      role="group"
      aria-label="Filter movies by genre"
    >
      {filters.map((filter) => {
        const active =
          filter === allLabel
            ? selected === ''
            : selected === filter

        return (
          <button
            key={filter}
            type="button"
            onClick={() =>
              onChange(filter === allLabel ? '' : filter)
            }
            aria-pressed={active}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition ${
              active
                ? 'border-cine-primary bg-cine-primary text-white'
                : 'border-white/10 bg-cine-surface text-cine-muted hover:border-white/30 hover:text-white'
            }`}
          >
            {filter}
          </button>
        )
      })}
    </div>
  )
}
