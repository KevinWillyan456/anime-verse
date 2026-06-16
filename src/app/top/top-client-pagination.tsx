'use client'

import { useCallback, useState } from 'react'
import { toast } from 'sonner'

import type { Anime } from '@/types/anime'

import { AnimeCard } from '@/components/anime/anime-card'
import { LoadMore } from '@/components/shared/load-more'
import { getTopAnime } from '@/lib/jikan'

interface TopClientPaginationProps {
  currentPage: number
  filter: string
  hasNextPage: boolean
}

export function TopClientPagination({
  currentPage,
  filter,
  hasNextPage: initialHasNext,
}: TopClientPaginationProps) {
  const [animes, setAnimes] = useState<Anime[]>([])
  const [page, setPage] = useState(currentPage)
  const [hasNextPage, setHasNextPage] = useState(initialHasNext)
  const [isLoading, setIsLoading] = useState(false)

  const handleLoadMore = useCallback(async () => {
    if (isLoading) return

    setIsLoading(true)
    try {
      const nextPage = page + 1
      const data = await getTopAnime(nextPage, filter)
      setAnimes((prev) => [...prev, ...data.data])
      setPage(nextPage)
      setHasNextPage(data.pagination.has_next_page)
    } catch {
      toast.error('Erro ao carregar mais animes')
    } finally {
      setIsLoading(false)
    }
  }, [isLoading, page, filter])

  return (
    <>
      {animes.length > 0 && (
        <>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {animes.map((anime) => (
              <AnimeCard anime={anime} key={anime.mal_id} />
            ))}
          </div>
        </>
      )}
      <LoadMore hasNextPage={hasNextPage} isLoading={isLoading} onLoadMore={handleLoadMore} />
    </>
  )
}
