import { Play } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { fetchSeasonNow } from '@/lib/queries'

export async function HeroHome() {
  let featured

  try {
    const seasonData = await fetchSeasonNow()
    const validAnimes = seasonData.data.filter(
      (a) => a.score && a.synopsis && a.images.webp.large_image_url,
    )
    featured = validAnimes[0]
  } catch {
    featured = null
  }

  if (!featured) {
    return (
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-6 text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Bem-vindo ao <span className="text-primary">AnimeVerse</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl text-lg">
              Descubra, explore e favorite seus animes favoritos. Catálogo completo com informações
              da API MyAnimeList.
            </p>
            <div className="flex gap-4">
              <Button asChild size="lg">
                <Link href="/search">Explorar Animes</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/top">Top Anime</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  const imageUrl = featured.images.webp.large_image_url || featured.images.jpg.large_image_url

  return (
    <section className="relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          alt=""
          className="object-cover brightness-[0.45] dark:brightness-[0.25]"
          fill
          priority
          sizes="100vw"
          src={imageUrl}
        />
        <div
          aria-hidden="true"
          className="from-background/80 via-background/30 to-background/10 dark:from-background dark:via-background/60 dark:to-background/40 absolute inset-0 bg-gradient-to-t"
        />
        <div
          aria-hidden="true"
          className="from-background/80 to-background/30 dark:from-background dark:to-background/50 absolute inset-0 bg-gradient-to-r via-transparent dark:via-transparent"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="bg-primary/20 text-primary ring-primary/30 rounded-full px-3 py-1 text-xs font-medium ring-1">
              Destaque da Temporada
            </span>
            {featured.type && (
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
                {featured.type}
              </span>
            )}
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {featured.title}
          </h1>
          <div className="mt-3 flex items-center gap-4 text-sm text-white/70">
            {featured.score && (
              <span className="flex items-center gap-1">
                <span className="text-yellow-400">★</span>
                {featured.score.toFixed(1)}
              </span>
            )}
            {featured.episodes && <span>{featured.episodes} episódios</span>}
            {featured.year && <span>{featured.year}</span>}
          </div>
          {featured.synopsis && (
            <p className="mt-4 line-clamp-3 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
              {featured.synopsis}
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild className="gap-2" size="lg">
              <Link href={`/anime/${featured.mal_id}`}>
                <Play className="h-4 w-4 fill-current" />
                Ver Detalhes
              </Link>
            </Button>
            <Button
              asChild
              className="border-white/20 bg-white/10 text-white hover:bg-white/20"
              size="lg"
              variant="outline"
            >
              <Link href="/search">Explorar</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
