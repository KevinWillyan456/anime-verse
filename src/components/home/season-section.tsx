import type { Anime } from '@/types/anime'

import { AnimeGrid } from '@/components/anime/anime-grid'
import { SectionHeader } from '@/components/shared/section-header'
import { fetchSeasonNow } from '@/lib/queries'

export async function SeasonNowSection() {
  let animes: Anime[]

  try {
    const data = await fetchSeasonNow()
    animes = data.data
      .filter((anime, index, self) => index === self.findIndex((a) => a.mal_id === anime.mal_id))
      .slice(0, 12)
  } catch {
    return null
  }

  if (animes.length === 0) return null

  return (
    <section>
      <SectionHeader
        action={{ href: '/seasons', label: 'Ver todos' }}
        subtitle="Animes lançando esta temporada"
        title="Temporada Atual"
      />
      <div className="mt-5">
        <AnimeGrid animes={animes} />
      </div>
    </section>
  )
}
