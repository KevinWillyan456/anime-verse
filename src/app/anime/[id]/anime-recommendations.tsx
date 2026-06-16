import { ThumbsUp } from 'lucide-react'

import type { AnimeRecommendation } from '@/types/anime'

import { Recommendations } from '@/components/anime/recommendations'

interface AnimeRecommendationsSectionProps {
  recommendations: AnimeRecommendation[]
}

export function AnimeRecommendationsSection({ recommendations }: AnimeRecommendationsSectionProps) {
  if (recommendations.length === 0) return null

  return (
    <section className="space-y-5">
      <h2 className="flex items-center gap-2 text-xl font-bold">
        <ThumbsUp className="text-primary h-5 w-5" />
        Recomendações
      </h2>
      <Recommendations recommendations={recommendations} />
    </section>
  )
}
