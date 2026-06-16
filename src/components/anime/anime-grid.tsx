import type { Anime } from '@/types/anime'

import { cn } from '@/lib/utils'

import { AnimeCard } from './anime-card'

interface AnimeGridProps {
  animes: Anime[]
  className?: string
}

export function AnimeGrid({ animes, className }: AnimeGridProps) {
  if (animes.length === 0) return null

  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6',
        className,
      )}
    >
      {animes.map((anime) => (
        <AnimeCard anime={anime} key={anime.mal_id} />
      ))}
    </div>
  )
}
