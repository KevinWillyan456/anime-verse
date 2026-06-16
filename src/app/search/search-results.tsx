'use client'

import { useCallback, useState } from 'react'
import { toast } from 'sonner'

import type { Anime, AnimeSearchParams, Pagination } from '@/types/anime'

import { AnimeCard } from '@/components/anime/anime-card'
import { LoadMore } from '@/components/shared/load-more'
import { getAnimeList } from '@/lib/jikan'

interface SearchResultsProps {
  animes: Anime[]
  pagination: Pagination
  params: AnimeSearchParams
}

export function SearchResults({
  animes: initialAnimes,
  pagination: initialPagination,
  params,
}: SearchResultsProps) {
  const [animes, setAnimes] = useState<Anime[]>(initialAnimes)
  const [pagination, setPagination] = useState<Pagination>(initialPagination)
  const [isLoading, setIsLoading] = useState(false)

  const handleLoadMore = useCallback(async () => {
    if (isLoading || !pagination.has_next_page) return

    setIsLoading(true)
    try {
      const nextPage = pagination.current_page + 1
      const data = await getAnimeList({ ...params, page: nextPage })
      setAnimes((prev) => [...prev, ...data.data])
      setPagination(data.pagination)
    } catch {
      toast.error('Erro ao carregar mais resultados')
    } finally {
      setIsLoading(false)
    }
  }, [isLoading, pagination, params])

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {animes.map((anime) => (
          <AnimeCard anime={anime} key={anime.mal_id} />
        ))}
      </div>
      <LoadMore
        hasNextPage={pagination.has_next_page}
        isLoading={isLoading}
        onLoadMore={handleLoadMore}
      />
    </>
  )
}
