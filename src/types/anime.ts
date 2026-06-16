export interface Aired {
  from: null | string
  prop: {
    from: AiredProp
    to: AiredProp
  }
  string: string
  to: null | string
}

export interface AiredProp {
  day: null | number
  month: null | number
  year: null | number
}

export interface Anime {
  aired: Aired
  airing: boolean
  approved: boolean
  background: null | string
  broadcast: Broadcast
  demographics: Genre[]
  duration: string
  episodes: null | number
  explicit_genres: Genre[]
  favorites: null | number
  genres: Genre[]
  images: AnimeImages
  licensors: Producer[]
  mal_id: number
  members: null | number
  popularity: null | number
  producers: Producer[]
  rank: null | number
  rating: string
  score: null | number
  scored_by: null | number
  season: null | string
  source: string
  status: string
  studios: Studio[]
  synopsis: null | string
  themes: Genre[]
  title: string
  title_english: null | string
  title_japanese: null | string
  title_synonyms: string[]
  titles: Title[]
  trailer: Trailer
  type: string
  url: string
  year: null | number
}

export interface AnimeFull extends Anime {
  external: ExternalLink[]
  relations: Relation[]
  streaming: ExternalLink[]
  theme: ThemeInfo
}

export interface AnimeImage {
  image_url: string
  large_image_url: string
  small_image_url: string
}

export interface AnimeImages {
  jpg: AnimeImage
  webp: AnimeImage
}

export type AnimeOrderBy =
  | 'end_date'
  | 'episodes'
  | 'favorites'
  | 'mal_id'
  | 'members'
  | 'popularity'
  | 'rank'
  | 'rating'
  | 'score'
  | 'scored_by'
  | 'start_date'
  | 'title'
  | 'type'

export type AnimeRating = 'g' | 'pg13' | 'pg' | 'r17' | 'r' | 'rx'

export interface AnimeRecommendation {
  entry: RecommendationEntry
  url: string
  votes: number
}

export interface AnimeSearchParams {
  end_date?: string
  genres?: string
  genres_exclude?: string
  letter?: string
  limit?: number
  max_score?: number
  min_score?: number
  order_by?: AnimeOrderBy
  page?: number
  producers?: string
  q?: string
  rating?: AnimeRating
  score?: number
  sfw?: boolean
  sort?: AnimeSort
  start_date?: string
  status?: AnimeStatus
  type?: AnimeType
}

export type AnimeSort = 'asc' | 'desc'

export type AnimeStatus = 'airing' | 'complete' | 'upcoming'

export type AnimeType = 'movie' | 'music' | 'ona' | 'ova' | 'special' | 'tv'

export interface Broadcast {
  day: null | string
  string: null | string
  time: null | string
  timezone: null | string
}

export interface Character {
  about: null | string
  favorites: number
  images: AnimeImages
  mal_id: number
  name: string
  name_kanji: null | string
  nicknames: string[]
  url: string
}

export interface CharacterRole {
  character: Character
  role: string
  voice_actors: VoiceActor[]
}

export interface ExternalLink {
  name: string
  url: string
}

export interface Genre {
  mal_id: number
  name: string
  type: string
  url: string
}

export interface GenreList {
  count: number
  mal_id: number
  name: string
  url: string
}

export interface JikanListResponse<T> {
  data: T[]
  pagination: Pagination
}

export interface JikanResponse<T> {
  data: T
  pagination?: Pagination
}

export interface Pagination {
  current_page: number
  has_next_page: boolean
  items: {
    count: number
    per_page: number
    total: number
  }
  last_visible_page: number
}

export interface Producer {
  mal_id: number
  name: string
  type: string
  url: string
}

export interface RecommendationEntry {
  images: AnimeImages
  mal_id: number
  title: string
  url: string
}

export interface Relation {
  entry: Producer[]
  relation: string
}

export interface Studio {
  mal_id: number
  name: string
  type: string
  url: string
}

export interface ThemeInfo {
  endings: string[]
  openings: string[]
}

export interface Title {
  title: string
  type: string
}

export interface Trailer {
  embed_url: null | string
  images: {
    image_url: null | string
    large_image_url: null | string
    maximum_image_url: null | string
    medium_image_url: null | string
    small_image_url: null | string
  }
  url: null | string
  youtube_id: null | string
}

export interface VoiceActor {
  language: string
  person: {
    images: AnimeImages
    mal_id: number
    name: string
    url: string
  }
}
