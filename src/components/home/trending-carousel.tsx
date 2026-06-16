'use client'

import type { Anime } from '@/types/anime'

import { AnimeCard } from '@/components/anime/anime-card'

interface TrendingCarouselProps {
  animes: Anime[]
}

export function TrendingCarousel({ animes }: TrendingCarouselProps) {
  return (
    <div className="relative">
      <div
        className="scrollbar-none flex snap-x snap-proximity gap-4 overflow-x-auto pb-4"
        style={{ scrollbarWidth: 'none' }}
      >
        {animes.map((anime) => (
          <div
            className="w-[180px] shrink-0 snap-start sm:w-[200px] md:w-[220px]"
            key={anime.mal_id}
          >
            <AnimeCard anime={anime} />
          </div>
        ))}
      </div>
      {/* Gradient fade on the right edge to indicate more content */}
      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l to-transparent" />
    </div>
  )
}
