'use client'

import { Heart, Play, Share2, Star } from 'lucide-react'
import Image from 'next/image'
import { toast } from 'sonner'

import type { AnimeFull } from '@/types/anime'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useFavorites } from '@/hooks/use-favorites'
import { cn } from '@/lib/utils'

interface AnimeDetailProps {
  anime: AnimeFull
}

export function AnimeDetail({ anime }: AnimeDetailProps) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorite = isFavorite(anime.mal_id)

  const handleShare = async () => {
    const url = window.location.href
    if (navigator.share) {
      try {
        await navigator.share({
          text: `Confira ${anime.title} no AnimeVerse!`,
          title: anime.title,
          url,
        })
      } catch {
        // user cancelled
      }
    } else {
      await navigator.clipboard.writeText(url)
      toast.success('Link copiado para a área de transferência!')
    }
  }

  const handleFavorite = () => {
    toggleFavorite(anime.mal_id)
    if (!favorite) {
      toast.success(`${anime.title} adicionado aos favoritos!`)
    } else {
      toast.success(`${anime.title} removido dos favoritos.`)
    }
  }

  const imageUrl = anime.images.webp.large_image_url || anime.images.jpg.large_image_url

  return (
    <>
      {/* Hero Section */}
      <section className="border-border/50 relative overflow-hidden rounded-2xl border">
        <div className="absolute inset-0">
          <Image
            alt=""
            className="object-cover brightness-[0.2]"
            fill
            priority
            sizes="100vw"
            src={imageUrl}
          />
          <div className="from-background via-background/70 to-background/30 absolute inset-0 bg-gradient-to-t" />
        </div>

        <div className="relative flex flex-col gap-6 p-6 sm:p-8 md:flex-row lg:p-12">
          {/* Poster */}
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[250px] shrink-0 overflow-hidden rounded-xl shadow-2xl md:mx-0">
            <Image
              alt={anime.title}
              className="object-cover"
              fill
              priority
              sizes="250px"
              src={imageUrl}
            />
          </div>

          {/* Info */}
          <div className="flex flex-1 flex-col justify-center">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2">
                <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                  {anime.title}
                </h1>
                {anime.title_japanese && (
                  <p className="text-sm text-white/50">{anime.title_japanese}</p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  aria-label={favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                  className={cn(
                    'border-white/20 bg-white/10 text-white hover:bg-white/20',
                    favorite && 'border-primary/50 bg-primary/20 text-primary',
                  )}
                  onClick={handleFavorite}
                  size="sm"
                  variant="outline"
                >
                  <Heart className={cn('mr-1.5 h-4 w-4', favorite && 'fill-primary')} />
                  {favorite ? 'Favoritado' : 'Favoritar'}
                </Button>
                <Button
                  aria-label="Compartilhar anime"
                  className="border-white/20 bg-white/10 text-white hover:bg-white/20"
                  onClick={handleShare}
                  size="sm"
                  variant="outline"
                >
                  <Share2 className="mr-1.5 h-4 w-4" />
                  Compartilhar
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
              {anime.score && (
                <div className="flex items-center gap-1.5 rounded-lg bg-yellow-500/20 px-3 py-1.5">
                  <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                  <span className="font-semibold text-yellow-500">{anime.score.toFixed(1)}</span>
                  {anime.scored_by && (
                    <span className="text-yellow-500/60">({anime.scored_by.toLocaleString()})</span>
                  )}
                </div>
              )}
              {anime.rank && <span className="text-white/60">Rank #{anime.rank}</span>}
              {anime.popularity && (
                <span className="text-white/60">Popularidade #{anime.popularity}</span>
              )}
            </div>

            {/* Details */}
            <div className="mt-4 flex flex-wrap gap-2">
              {anime.episodes && (
                <Badge className="border-white/10 bg-white/10 text-white/80" variant="secondary">
                  {anime.episodes} eps
                </Badge>
              )}
              {anime.duration && (
                <Badge className="border-white/10 bg-white/10 text-white/80" variant="secondary">
                  {anime.duration}
                </Badge>
              )}
              {anime.rating && (
                <Badge className="border-white/10 bg-white/10 text-white/80" variant="secondary">
                  {anime.rating}
                </Badge>
              )}
              {anime.season && anime.year && (
                <Badge className="border-white/10 bg-white/10 text-white/80" variant="secondary">
                  {anime.season} {anime.year}
                </Badge>
              )}
            </div>

            {/* Synopsis */}
            {anime.synopsis && (
              <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-white/60">
                {anime.synopsis}
              </p>
            )}

            {/* Genres */}
            {anime.genres.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {anime.genres.map((genre) => (
                  <Badge
                    className="border-primary/30 bg-primary/10 text-primary"
                    key={genre.mal_id}
                  >
                    {genre.name}
                  </Badge>
                ))}
              </div>
            )}

            {/* Studios */}
            {anime.studios.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-white/40">
                <span>Estúdio:</span>
                {anime.studios.map((studio) => (
                  <Badge
                    className="border-white/10 text-white/60"
                    key={studio.mal_id}
                    variant="outline"
                  >
                    {studio.name}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Trailer Section */}
      {anime.trailer?.embed_url && (
        <section className="space-y-4">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <Play className="text-primary h-5 w-5" />
            Trailer
          </h2>
          <div className="border-border/50 relative aspect-video overflow-hidden rounded-2xl border">
            <iframe
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
              loading="lazy"
              src={anime.trailer.embed_url}
              title={`${anime.title} Trailer`}
            />
          </div>
        </section>
      )}
    </>
  )
}
