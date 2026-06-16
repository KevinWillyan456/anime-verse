import { AnimeGrid } from '@/components/anime/anime-grid'
import { SectionHeader } from '@/components/shared/section-header'
import { fetchTopAnime } from '@/lib/queries'

export async function TopRatedSection() {
  let animes

  try {
    const data = await fetchTopAnime(1, 'bypopularity')
    animes = data.data.slice(0, 12)
  } catch {
    return null
  }

  if (animes.length === 0) return null

  return (
    <section>
      <SectionHeader
        action={{ href: '/top', label: 'Ver todos' }}
        subtitle="Animes mais populares de todos os tempos"
        title="Mais Populares"
      />
      <div className="mt-5">
        <AnimeGrid animes={animes} />
      </div>
    </section>
  )
}
