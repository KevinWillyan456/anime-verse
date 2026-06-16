'use client'

import { Heart, Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import type { Anime } from '@/types/anime'

import { useFavorites } from '@/hooks/use-favorites'
import { cn } from '@/lib/utils'

interface AnimeCardProps {
  anime: Anime
  className?: string
}

export function AnimeCard({ anime, className }: AnimeCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorite = isFavorite(anime.mal_id)

  return (
    <div className={cn('group relative', className)}>
      <Link
        aria-label={`Ver detalhes de ${anime.title}`}
        className="block"
        href={`/anime/${anime.mal_id}`}
      >
        <div className="border-border/50 bg-card group-hover:shadow-glow-red-hover group-hover:border-primary/30 relative aspect-[3/4] overflow-hidden rounded-xl border transition-all duration-300 group-hover:-translate-y-1">
          <Image
            alt={anime.title}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            fill
            loading="lazy"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            src={anime.images.webp.large_image_url || anime.images.jpg.large_image_url}
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          {/* Score Badge */}
          {anime.score && (
            <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-black/70 px-2 py-1 text-xs font-semibold text-yellow-400 backdrop-blur-sm">
              <Star className="h-3 w-3 fill-yellow-400" />
              {anime.score.toFixed(1)}
            </div>
          )}

          {/* Bottom Info */}
          <div className="absolute right-0 bottom-0 left-0 p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {anime.episodes && (
              <span className="text-xs text-white/80">{anime.episodes} episódios</span>
            )}
            {anime.type && (
              <span className="bg-primary/80 ml-2 rounded px-1.5 py-0.5 text-[10px] font-medium text-white">
                {anime.type}
              </span>
            )}
          </div>
        </div>
        <div className="mt-2 space-y-0.5 px-0.5">
          <h3 className="text-foreground group-hover:text-primary line-clamp-2 text-sm leading-tight font-medium transition-colors">
            {anime.title}
          </h3>
          <div className="text-muted-foreground flex items-center gap-2 text-xs">
            {anime.year && <span>{anime.year}</span>}
            {anime.score && (
              <span className="flex items-center gap-1">
                <Star className="h-3 w-3 fill-yellow-500/70 text-yellow-500" />
                {anime.score.toFixed(1)}
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Favorite Button */}
      <button
        aria-label={favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        className={cn(
          'absolute top-2 left-2 z-10 flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-sm transition-all duration-200',
          favorite
            ? 'bg-primary/20 text-primary'
            : 'bg-black/50 text-white/70 opacity-0 group-hover:opacity-100',
        )}
        onClick={(e) => {
          e.preventDefault()
          toggleFavorite(anime.mal_id)
        }}
        type="button"
      >
        <Heart className={cn('h-4 w-4', favorite && 'fill-primary')} />
      </button>
    </div>
  )
}
