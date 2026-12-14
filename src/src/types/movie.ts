
export interface Movie {
  id: string
  title: string
  originalTitle?: string
  description: string
  poster: string
  backdrop: string
  releaseYear: number
  rating: number
  genres: string[]
  duration: number
  language: string
  country: string
  status: 'ongoing' | 'completed' | 'upcoming'
  featured?: boolean
  trending?: boolean
  recapIds: string[]
  videoUrl?: string
  trailerUrl?: string
  createdAt?: string
}

export interface MovieFilter {
  query?: string
  genre?: string
  year?: number
  status?: Movie['status']
  sortBy?: 'latest' | 'rating' | 'popular'
}

export interface MovieCategory {
  id: string
  name: string
  slug: string
}

export interface MovieResponse {
  movies: Movie[]
  total: number
  page: number
  limit: number
}
