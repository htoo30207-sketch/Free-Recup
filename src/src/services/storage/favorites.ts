
import { STORAGE_KEYS } from '../../utils/constants'

function readFavorites(): string[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.FAVORITES)

    if (!saved) return []

    const parsed: unknown = JSON.parse(saved)

    if (!Array.isArray(parsed)) return []

    return parsed.filter(
      (id): id is string => typeof id === 'string'
    )
  } catch {
    return []
  }
}

function saveFavorites(ids: string[]): void {
  try {
    localStorage.setItem(
      STORAGE_KEYS.FAVORITES,
      JSON.stringify(ids)
    )
  } catch (error) {
    console.error('Unable to save favorites:', error)
  }
}

export function getFavorites(): string[] {
  return readFavorites()
}

export function isFavorite(movieId: string): boolean {
  return readFavorites().includes(movieId)
}

export function toggleFavorite(movieId: string): string[] {
  const favorites = readFavorites()

  const updated = favorites.includes(movieId)
    ? favorites.filter((id) => id !== movieId)
    : [...favorites, movieId]

  saveFavorites(updated)

  return updated
}

export function clearFavorites(): void {
  saveFavorites([])
}
