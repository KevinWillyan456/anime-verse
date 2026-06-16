import type { Metadata } from 'next'

import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import type { AnimeFull, AnimeRecommendation, CharacterRole } from '@/types/anime'

import { ErrorState } from '@/components/shared/error-state'
import { DetailSkeleton } from '@/components/shared/skeletons'
import { fetchAnimeCharacters, fetchAnimeFull, fetchAnimeRecommendations } from '@/lib/queries'

import { AnimeCharacters } from './anime-characters'
import { AnimeDetail } from './anime-detail'
import { AnimeRecommendationsSection } from './anime-recommendations'

interface AnimePageProps {
  params: Promise<{ id: string }>
}

export default async function AnimePage({ params }: AnimePageProps) {
  const { id } = await params
  const animeId = Number(id)

  if (Number.isNaN(animeId)) {
    notFound()
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Suspense fallback={<DetailSkeleton />}>
        <AnimeDetailSection id={animeId} />
      </Suspense>
    </div>
  )
}

export async function generateMetadata({ params }: AnimePageProps): Promise<Metadata> {
  try {
    const { id } = await params
    const { data } = await fetchAnimeFull(Number(id))
    return {
      description: data.synopsis?.slice(0, 160) || `Detalhes de ${data.title}`,
      openGraph: {
        description: data.synopsis?.slice(0, 160) || undefined,
        images: data.images.webp.large_image_url,
        title: data.title,
      },
      title: data.title,
      twitter: {
        card: 'summary_large_image',
        description: data.synopsis?.slice(0, 160) || undefined,
        images: [data.images.webp.large_image_url],
        title: data.title,
      },
    }
  } catch {
    return {
      title: 'Anime não encontrado',
    }
  }
}

async function AnimeDetailSection({ id }: { id: number }) {
  const { anime, characters, error, recommendations } = await fetchAnimeDetailData(id)

  if (error || !anime) {
    return (
      <ErrorState
        message="O anime que você procura não existe ou ocorreu um erro ao carregar."
        title="Anime não encontrado"
      />
    )
  }

  return (
    <div className="space-y-12">
      <AnimeDetail anime={anime} />
      {characters.length > 0 && <AnimeCharacters characters={characters} />}
      {recommendations.length > 0 && (
        <AnimeRecommendationsSection recommendations={recommendations} />
      )}
    </div>
  )
}

async function fetchAnimeDetailData(id: number) {
  try {
    const { data } = await fetchAnimeFull(id)
    const [charactersRes, recommendationsRes] = await Promise.allSettled([
      fetchAnimeCharacters(id),
      fetchAnimeRecommendations(id),
    ])

    const characters: CharacterRole[] =
      charactersRes.status === 'fulfilled' ? charactersRes.value.data : []
    const recommendations: AnimeRecommendation[] =
      recommendationsRes.status === 'fulfilled' ? recommendationsRes.value.data : []

    return { anime: data, characters, error: false, recommendations }
  } catch {
    return {
      anime: null as AnimeFull | null,
      characters: [] as CharacterRole[],
      error: true,
      recommendations: [] as AnimeRecommendation[],
    }
  }
}
