import { Suspense } from 'react'

import { AnimeGridSkeleton, CarouselSkeleton, HeroSkeleton } from '@/components/shared/skeletons'

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<HeroSkeleton />}>
        <HomeHeroSection />
      </Suspense>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6 lg:px-8">
        <Suspense fallback={<CarouselSkeleton />}>
          <TrendingSection />
        </Suspense>

        <Suspense fallback={<AnimeGridSkeleton count={10} />}>
          <TopRatedSection />
        </Suspense>

        <Suspense fallback={<AnimeGridSkeleton count={10} />}>
          <SeasonNowSection />
        </Suspense>
      </div>
    </>
  )
}

async function HomeHeroSection() {
  const { HeroHome } = await import('@/components/home/hero-home')
  return <HeroHome />
}

async function SeasonNowSection() {
  const { SeasonNowSection } = await import('@/components/home/season-section')
  return <SeasonNowSection />
}

async function TopRatedSection() {
  const { TopRatedSection } = await import('@/components/home/top-rated-section')
  return <TopRatedSection />
}

async function TrendingSection() {
  const { TrendingSection } = await import('@/components/home/trending-section')
  return <TrendingSection />
}
