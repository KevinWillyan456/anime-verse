import { AnimeGridSkeleton, HeroSkeleton } from '@/components/shared/skeletons'

export default function RootLoading() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6 lg:px-8">
      <HeroSkeleton />
      <div>
        <div className="bg-muted mb-5 h-7 w-32 animate-pulse rounded" />
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              className="bg-muted aspect-[3/4] min-w-[180px] shrink-0 animate-pulse rounded-xl md:min-w-[200px]"
              key={i}
            />
          ))}
        </div>
      </div>
      <div>
        <div className="bg-muted mb-5 h-7 w-40 animate-pulse rounded" />
        <AnimeGridSkeleton count={12} />
      </div>
      <div>
        <div className="bg-muted mb-5 h-7 w-36 animate-pulse rounded" />
        <AnimeGridSkeleton count={12} />
      </div>
    </div>
  )
}
