import type { Metadata } from 'next'

import { Trophy } from 'lucide-react'
import { Suspense } from 'react'

import { SectionHeader } from '@/components/shared/section-header'
import { AnimeGridSkeleton } from '@/components/shared/skeletons'

import { TopContent } from './top-content'

export const metadata: Metadata = {
  description: 'Os melhores animes de todos os tempos ranqueados.',
  title: 'Top Anime',
}

interface TopPageProps {
  searchParams: Promise<{ filter?: string; page?: string }>
}

export default async function TopPage({ searchParams }: TopPageProps) {
  const params = await searchParams
  const page = Number(params.page) || 1
  const filter = params.filter || ''

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <SectionHeader className="mb-2" subtitle="Os animes mais bem avaliados" title="Top Anime">
        <div className="mt-4 flex items-center gap-2">
          {[
            { label: 'Todos', value: '' },
            { label: 'Exibindo', value: 'airing' },
            { label: 'Popularidade', value: 'bypopularity' },
            { label: 'Favoritos', value: 'favorite' },
          ].map((tab) => (
            <a
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                filter === tab.value
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-accent hover:text-foreground'
              }`}
              href={`/top?${tab.value ? `filter=${tab.value}` : ''}`}
              key={tab.value}
            >
              {tab.value === '' && <Trophy className="h-3.5 w-3.5" />}
              {tab.label}
            </a>
          ))}
        </div>
      </SectionHeader>

      <Suspense fallback={<AnimeGridSkeleton count={25} />} key={`top-${page}-${filter}`}>
        <TopContent filter={filter} page={page} />
      </Suspense>
    </div>
  )
}
