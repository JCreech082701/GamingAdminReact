// These types match the DTOs in my GamingAdminAPI.
// (The API sends JSON with camelCase property names.)

export interface Genre {
  id: number
  title: string
}

export interface GamerRating {
  id: number
  title: string // ESRB: E, E10+, T, M
}

export interface User {
  name: string
}

export interface Review {
  id: number
  gameId: number
  description: string
  rating: number // 1-5
  isPublished: boolean
  createdBy: string
  createdDate: string // ISO 8601
  user: User | null // null if the reviewer isn't in UserSnapshot
}

export interface Game {
  id: number
  title: string
  synopsis: string
  platform: string
  achievements: string
  releaseDate: string // ISO 8601
  price: number
  imageUrl: string
  genre: Genre
  gamerRating: GamerRating
  reviews?: Review[] // only returned by GET api/games/{id}
  reviewCount: number // published reviews, only filled in by GET api/games
}
