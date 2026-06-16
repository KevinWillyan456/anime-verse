import { AnimeGridSkeleton, FilterBarSkeleton } from '@/components/shared/skeletons'

export default function SearchLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="bg-muted h-9 w-64 animate-pulse rounded" />
        <div className="bg-muted mt-1 h-5 w-48 animate-pulse rounded" />
      </div>
      <div className="mb-6">
        <FilterBarSkeleton />
      </div>
      <AnimeGridSkeleton count={24} />
    </div>
  )
}
