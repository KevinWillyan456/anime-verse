import type { Anime } from '@/types/anime'

import { AnimeGrid } from '@/components/anime/anime-grid'
import { ErrorState } from '@/components/shared/error-state'
import { fetchTopAnime } from '@/lib/queries'

import { TopClientPagination } from './top-client-pagination'

interface TopContentProps {
  filter: string
  page: number
}

export async function TopContent({ filter, page }: TopContentProps) {
  const result = await fetchTopData(page, filter)

  if (result.error) {
    return (
      <ErrorState
        message="Não foi possível carregar a lista de animes. Tente novamente mais tarde."
        title="Erro ao carregar"
      />
    )
  }

  if (result.data.length === 0) {
    return (
      <ErrorState
        message="Não há animes para exibir nesta categoria."
        title="Nenhum anime encontrado"
      />
    )
  }

  return (
    <div>
      <AnimeGrid animes={result.data} />
      <TopClientPagination currentPage={page} filter={filter} hasNextPage={result.hasNextPage} />
    </div>
  )
}

async function fetchTopData(page: number, filter: string) {
  try {
    const data = await fetchTopAnime(page, filter)
    return {
      data: data.data,
      error: false,
      hasNextPage: data.pagination.has_next_page,
    }
  } catch {
    return { data: [] as Anime[], error: true, hasNextPage: false }
  }
}
