export const JIKAN_BASE_URL = 'https://api.jikan.moe/v4'

export const SITE_NAME = 'AnimeVerse'
export const SITE_DESCRIPTION =
  'Descubra, explore e favorite seus animes favoritos. Catálogo completo com informações da API MyAnimeList.'
export const SITE_URL = 'https://animeverse.com'

export const ANIME_TYPE_OPTIONS = [
  { label: 'Todos', value: '' },
  { label: 'TV', value: 'tv' },
  { label: 'Movie', value: 'movie' },
  { label: 'OVA', value: 'ova' },
  { label: 'ONA', value: 'ona' },
  { label: 'Special', value: 'special' },
] as const

export const ANIME_STATUS_OPTIONS = [
  { label: 'Todos', value: '' },
  { label: 'Exibindo', value: 'airing' },
  { label: 'Completo', value: 'complete' },
  { label: 'Em Breve', value: 'upcoming' },
] as const

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/top', label: 'Top Anime' },
  { href: '/seasons', label: 'Temporada Atual' },
] as const

export const CACHE_REVALIDATE = 3600 // 1 hour
export const STALE_TIME = 60 * 60 * 1000 // 1 hour in ms
