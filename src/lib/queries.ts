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

import {
  getAnimeCharacters,
  getAnimeFullById,
  getAnimeList,
  getAnimeRecommendations,
  getGenres,
  getSeasonNow,
  getTopAnime,
} from './jikan'

export async function fetchAnimeCharacters(id: number): Promise<JikanResponse<CharacterRole[]>> {
  return await getAnimeCharacters(id)
}

export async function fetchAnimeFull(id: number): Promise<JikanResponse<AnimeFull>> {
  return await getAnimeFullById(id)
}

export async function fetchAnimeRecommendations(
  id: number,
): Promise<JikanResponse<AnimeRecommendation[]>> {
  return await getAnimeRecommendations(id)
}

export async function fetchAnimeSearch(
  params: AnimeSearchParams,
): Promise<JikanListResponse<Anime>> {
  return await getAnimeList(params)
}

export async function fetchGenres(): Promise<JikanResponse<GenreList[]>> {
  return await getGenres()
}

export async function fetchSeasonNow(page = 1): Promise<JikanListResponse<Anime>> {
  return await getSeasonNow(page)
}

export async function fetchTopAnime(page = 1, filter?: string): Promise<JikanListResponse<Anime>> {
  return await getTopAnime(page, filter)
}
