import { AnimeGridSkeleton } from '@/components/shared/skeletons'

export default function TopLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="bg-muted mb-5 h-9 w-40 animate-pulse rounded" />
      <div className="mb-6 flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div className="bg-muted h-9 w-28 animate-pulse rounded-full" key={i} />
        ))}
      </div>
      <AnimeGridSkeleton count={25} />
    </div>
  )
}
