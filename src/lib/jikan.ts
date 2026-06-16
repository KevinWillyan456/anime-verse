'use server'

import type {
  Anime,
  AnimeFull,
  AnimeRecommendation,
  AnimeSearchParams,
  CharacterRole,
  GenreList,
  JikanListResponse,
  JikanResponse,
} from '@/types/anime'

import { JIKAN_BASE_URL } from './constants'

class JikanAPIError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message)
    this.name = 'JikanAPIError'
  }
}

export async function getAnimeById(id: number): Promise<JikanResponse<Anime>> {
  return await fetchJikan<JikanResponse<Anime>>(`/anime/${id}`)
}

export async function getAnimeCharacters(id: number): Promise<JikanResponse<CharacterRole[]>> {
  return await fetchJikan<JikanResponse<CharacterRole[]>>(`/anime/${id}/characters`)
}

export async function getAnimeFullById(id: number): Promise<JikanResponse<AnimeFull>> {
  return await fetchJikan<JikanResponse<AnimeFull>>(`/anime/${id}/full`)
}

export async function getAnimeList(
  params: AnimeSearchParams = {},
): Promise<JikanListResponse<Anime>> {
  const searchParams = buildSearchParams(params)
  return await fetchJikan<JikanListResponse<Anime>>(`/anime?${searchParams.toString()}`)
}

export async function getAnimeRecommendations(
  id: number,
): Promise<JikanResponse<AnimeRecommendation[]>> {
  return await fetchJikan<JikanResponse<AnimeRecommendation[]>>(`/anime/${id}/recommendations`)
}

export async function getGenres(): Promise<JikanResponse<GenreList[]>> {
  return await fetchJikan<JikanResponse<GenreList[]>>('/genres/anime')
}

export async function getSeasonNow(page = 1): Promise<JikanListResponse<Anime>> {
  return await fetchJikan<JikanListResponse<Anime>>(`/seasons/now?page=${page}`)
}

export async function getTopAnime(page = 1, filter?: string): Promise<JikanListResponse<Anime>> {
  const params = new URLSearchParams({ page: String(page) })
  if (filter) params.set('filter', filter)
  return await fetchJikan<JikanListResponse<Anime>>(`/top/anime?${params.toString()}`)
}

export async function searchAnime(params: AnimeSearchParams): Promise<JikanListResponse<Anime>> {
  return await getAnimeList({ ...params, q: params.q })
}

function buildSearchParams(params: AnimeSearchParams): URLSearchParams {
  const searchParams = new URLSearchParams()

  const allowedParams: (keyof AnimeSearchParams)[] = [
    'q',
    'page',
    'limit',
    'type',
    'score',
    'min_score',
    'max_score',
    'status',
    'rating',
    'sfw',
    'genres',
    'genres_exclude',
    'order_by',
    'sort',
    'letter',
    'producers',
    'start_date',
    'end_date',
  ]

  for (const key of allowedParams) {
    const value = params[key]
    if (value !== undefined && value !== '' && value !== null) {
      searchParams.set(key, String(value))
    }
  }

  return searchParams
}

async function fetchJikan<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${JIKAN_BASE_URL}${endpoint}`

  const response = await fetch(url, {
    ...options,
    next: {
      revalidate: 3600,
    },
  })

  if (!response.ok) {
    if (response.status === 429) {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      return fetchJikan<T>(endpoint, options)
    }
    throw new JikanAPIError(`Jikan API error: ${response.statusText}`, response.status)
  }

  return response.json() as Promise<T>
}
