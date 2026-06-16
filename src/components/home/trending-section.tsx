import type { Anime } from '@/types/anime'

import { SectionHeader } from '@/components/shared/section-header'
import { fetchTopAnime } from '@/lib/queries'

import { TrendingCarousel } from './trending-carousel'

export async function TrendingSection() {
  let animes: Anime[]

  try {
    const data = await fetchTopAnime(1, 'airing')
    animes = data.data
      .filter((anime, index, self) => index === self.findIndex((a) => a.mal_id === anime.mal_id))
      .slice(0, 15)
  } catch {
    return null
  }

  if (animes.length === 0) return null

  return (
    <section>
      <SectionHeader
        action={{ href: '/top', label: 'Ver todos' }}
        subtitle="Animes mais populares do momento"
        title="Trending"
      />
      <div className="mt-5">
        <TrendingCarousel animes={animes} />
      </div>
    </section>
  )
}
