'use client'

import { useCallback, useState } from 'react'
import { toast } from 'sonner'

import type { Anime } from '@/types/anime'

import { AnimeCard } from '@/components/anime/anime-card'
import { LoadMore } from '@/components/shared/load-more'
import { getSeasonNow } from '@/lib/jikan'

interface SeasonClientPaginationProps {
  currentPage: number
  hasNextPage: boolean
}

export function SeasonClientPagination({
  currentPage,
  hasNextPage: initialHasNext,
}: SeasonClientPaginationProps) {
  const [animes, setAnimes] = useState<Anime[]>([])
  const [page, setPage] = useState(currentPage)
  const [hasNextPage, setHasNextPage] = useState(initialHasNext)
  const [isLoading, setIsLoading] = useState(false)

  const handleLoadMore = useCallback(async () => {
    if (isLoading) return

    setIsLoading(true)
    try {
      const nextPage = page + 1
      const data = await getSeasonNow(nextPage)
      setAnimes((prev) => [...prev, ...data.data])
      setPage(nextPage)
      setHasNextPage(data.pagination.has_next_page)
    } catch {
      toast.error('Erro ao carregar mais animes')
    } finally {
      setIsLoading(false)
    }
  }, [isLoading, page])

  return (
    <>
      {animes.length > 0 && (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {animes.map((anime) => (
            <AnimeCard anime={anime} key={anime.mal_id} />
          ))}
        </div>
      )}
      <LoadMore hasNextPage={hasNextPage} isLoading={isLoading} onLoadMore={handleLoadMore} />
    </>
  )
}
