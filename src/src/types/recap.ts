
export interface Recap {
  id: string
  movieId: string
  title: string
  description: string
  episodeNumber: number
  duration: number
  thumbnail: string
  videoUrl: string
  releaseDate: string
  views: number
  likes: number
  isFeatured?: boolean
  status: 'published' | 'draft' | 'processing'
}

export interface Episode {
  id: string
  recapId: string
  movieId: string
  episodeNumber: number
  title: string
  duration: number
  thumbnail: string
  videoUrl: string
}

export interface RecapProgress {
  recapId: string
  currentTime: number
  duration: number
  completed: boolean
  updatedAt: string
}
