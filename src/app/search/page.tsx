import type { Metadata } from 'next'

import { Search as SearchIcon } from 'lucide-react'
import { Suspense } from 'react'

import type { Anime, AnimeSearchParams, GenreList, Pagination } from '@/types/anime'

import { FilterBar } from '@/components/filters/filter-bar'
import { EmptyState } from '@/components/shared/empty-state'
import { ErrorState } from '@/components/shared/error-state'
import { AnimeGridSkeleton, FilterBarSkeleton } from '@/components/shared/skeletons'
import { fetchAnimeSearch, fetchGenres } from '@/lib/queries'

import { SearchResults } from './search-results'

export const metadata: Metadata = {
  description: 'Busque animes por nome, gênero, tipo e mais.',
  title: 'Buscar Animes',
}

interface SearchPageProps {
  searchParams: Promise<{
    genres?: string
    min_score?: string
    page?: string
    q?: string
    status?: string
    type?: string
  }>
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams
  const query = params.q || ''
  const page = Number(params.page) || 1

  const searchParamsObj: AnimeSearchParams = {
    limit: 24,
    page,
  }

  if (query) searchParamsObj.q = query
  if (params.genres) searchParamsObj.genres = params.genres
  if (params.type) searchParamsObj.type = params.type as AnimeSearchParams['type']
  if (params.status) searchParamsObj.status = params.status as AnimeSearchParams['status']
  if (params.min_score) searchParamsObj.min_score = Number(params.min_score)

  let genres: GenreList[] = []
  try {
    const genresData = await fetchGenres()
    genres = genresData.data
  } catch {
    // genres stays empty array
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          {query ? (
            <>
              Resultados para: <span className="text-primary">&ldquo;{query}&rdquo;</span>
            </>
          ) : (
            'Buscar Animes'
          )}
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          {query ? `Página ${page} dos resultados` : 'Encontre seu próximo anime favorito'}
        </p>
      </div>

      <div className="mb-6">
        <Suspense fallback={<FilterBarSkeleton />}>
          <FilterBar genres={genres} />
        </Suspense>
      </div>

      <Suspense
        fallback={<AnimeGridSkeleton count={24} />}
        key={`search-${query}-${page}-${params.genres}-${params.type}-${params.status}-${params.min_score}`}
      >
        <SearchResultsSection params={searchParamsObj} query={query} />
      </Suspense>
    </div>
  )
}

async function fetchSearchData(params: AnimeSearchParams) {
  try {
    const data = await fetchAnimeSearch(params)
    return { data: data.data, error: false, pagination: data.pagination }
  } catch {
    return { data: [] as Anime[], error: true, pagination: undefined as Pagination | undefined }
  }
}

async function SearchResultsSection({
  params,
  query,
}: {
  params: AnimeSearchParams
  query: string
}) {
  const result = await fetchSearchData(params)

  if (result.error) {
    return (
      <ErrorState
        message="Não foi possível completar a busca. Tente novamente mais tarde."
        title="Erro ao buscar animes"
      />
    )
  }

  if (result.data.length === 0) {
    if (query) {
      return (
        <EmptyState
          description={`Não encontramos animes para "${query}". Tente termos diferentes ou ajuste os filtros.`}
          icon={SearchIcon}
          title="Nenhum resultado encontrado"
        />
      )
    }
    return (
      <EmptyState
        description="Digite um termo de busca ou use os filtros ao lado para encontrar animes."
        icon={SearchIcon}
        title="Busque por animes"
      />
    )
  }

  if (!result.pagination) {
    return <ErrorState message="Erro ao carregar resultados." title="Erro inesperado" />
  }

  return <SearchResults animes={result.data} pagination={result.pagination} params={params} />
}
