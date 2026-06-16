import type { Metadata } from 'next'

import { Calendar } from 'lucide-react'
import { Suspense } from 'react'

import type { Anime } from '@/types/anime'

import { AnimeGrid } from '@/components/anime/anime-grid'
import { ErrorState } from '@/components/shared/error-state'
import { AnimeGridSkeleton } from '@/components/shared/skeletons'
import { fetchSeasonNow } from '@/lib/queries'

import { SeasonClientPagination } from './season-client-pagination'

export const metadata: Metadata = {
  description: 'Animes da temporada atual com informações atualizadas.',
  title: 'Temporada Atual',
}

interface SeasonsPageProps {
  searchParams: Promise<{ page?: string }>
}

export default async function SeasonsPage({ searchParams }: SeasonsPageProps) {
  const params = await searchParams
  const page = Number(params.page) || 1

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-foreground flex items-center gap-2 text-2xl font-bold tracking-tight">
          <Calendar className="text-primary h-6 w-6" />
          Temporada Atual
        </h1>
        <p className="text-muted-foreground text-sm">Animes sendo lançados agora</p>
      </div>

      <Suspense fallback={<AnimeGridSkeleton count={24} />} key={`season-${page}`}>
        <SeasonContent page={page} />
      </Suspense>
    </div>
  )
}

async function fetchSeasonData(page: number) {
  try {
    const data = await fetchSeasonNow(page)
    return { data: data.data, error: false, hasNextPage: data.pagination.has_next_page }
  } catch {
    return { data: [] as Anime[], error: true, hasNextPage: false }
  }
}

async function SeasonContent({ page }: { page: number }) {
  const result = await fetchSeasonData(page)

  if (result.error) {
    return (
      <ErrorState
        message="Não foi possível carregar a temporada atual. Tente novamente mais tarde."
        title="Erro ao carregar"
      />
    )
  }

  if (result.data.length === 0) {
    return (
      <ErrorState
        message="Não há animes listados para esta temporada no momento."
        title="Sem animes na temporada"
      />
    )
  }

  return (
    <div>
      <AnimeGrid animes={result.data} />
      <SeasonClientPagination currentPage={page} hasNextPage={result.hasNextPage} />
    </div>
  )
}
