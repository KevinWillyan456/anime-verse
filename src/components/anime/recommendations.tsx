import Image from 'next/image'
import Link from 'next/link'

import type { AnimeRecommendation } from '@/types/anime'

import { cn } from '@/lib/utils'

interface RecommendationsProps {
  className?: string
  recommendations: AnimeRecommendation[]
}

export function Recommendations({ className, recommendations }: RecommendationsProps) {
  if (recommendations.length === 0) return null

  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5',
        className,
      )}
    >
      {recommendations.slice(0, 15).map((rec) => (
        <Link className="group" href={`/anime/${rec.entry.mal_id}`} key={rec.entry.mal_id}>
          <div className="border-border/50 bg-card group-hover:border-primary/30 group-hover:shadow-glow-red relative aspect-[3/4] overflow-hidden rounded-xl border transition-all duration-300">
            <Image
              alt={rec.entry.title}
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              fill
              loading="lazy"
              sizes="(max-width: 640px) 50vw, 20vw"
              src={rec.entry.images.webp.image_url || rec.entry.images.jpg.image_url}
            />
            {rec.votes > 0 && (
              <div className="absolute top-2 right-2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] text-white backdrop-blur-sm">
                {rec.votes} votos
              </div>
            )}
          </div>
          <p className="text-foreground group-hover:text-primary mt-1.5 line-clamp-1 text-sm font-medium transition-colors">
            {rec.entry.title}
          </p>
        </Link>
      ))}
    </div>
  )
}
