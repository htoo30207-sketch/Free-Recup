
import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS } from '../utils/constants'

interface AppContextValue {
  favorites: string[]
  toggleFavorite: (movieId: string) => void
  isFavorite: (movieId: string) => boolean
  clearFavorites: () => void
}

const AppContext = createContext<AppContextValue | undefined>(
  undefined
)

interface AppProviderProps {
  children: ReactNode
}

export function AppProvider({ children }: AppProviderProps) {
  const [favorites, setFavorites] = useLocalStorage<string[]>(
    STORAGE_KEYS.FAVORITES,
    []
  )

  const value = useMemo<AppContextValue>(() => ({
    favorites,

    toggleFavorite: (movieId) => {
      setFavorites((current) =>
        current.includes(movieId)
          ? current.filter((id) => id !== movieId)
          : [...current, movieId]
      )
    },

    isFavorite: (movieId) => favorites.includes(movieId),

    clearFavorites: () => setFavorites([]),
  }), [favorites, setFavorites])

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext(): AppContextValue {
  const context = useContext(AppContext)

  if (!context) {
    throw new Error(
      'useAppContext must be used inside AppProvider'
    )
  }

  return context
}
