
export const APP_NAME = 'CineVerse'

export const APP_DESCRIPTION =
  'Discover movies, stories and movie recaps.'

export const APP_VERSION = '1.0.0'

export const ROUTES = {
  HOME: '/',
  DETAIL: '/movie/:id',
  SEARCH: '/search',
  WATCH: '/watch/:id',
  PROFILE: '/profile',
}

export const NAVIGATION = [
  { label: 'Home', path: '/', icon: 'home' },
  { label: 'Search', path: '/search', icon: 'search' },
  { label: 'My List', path: '/profile', icon: 'bookmark' },
]

export const MOVIE_GENRES = [
  'Action',
  'Adventure',
  'Animation',
  'Comedy',
  'Crime',
  'Drama',
  'Fantasy',
  'Horror',
  'Mystery',
  'Romance',
  'Sci-Fi',
  'Thriller',
]

export const DEFAULT_PAGE_SIZE = 20

export const STORAGE_KEYS = {
  FAVORITES: 'cineverse_favorites',
  WATCH_HISTORY: 'cineverse_watch_history',
  WATCH_PROGRESS: 'cineverse_watch_progress',
  THEME: 'cineverse_theme',
}
