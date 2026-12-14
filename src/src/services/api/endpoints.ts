export const API_ENDPOINTS = {
  MOVIES: '/data/movies.json',
  RECAPS: '/data/recaps.json',
} as const

export const API_TIMEOUT = 15000

export const API_HEADERS = {
  ACCEPT: 'application/json',
} as const
