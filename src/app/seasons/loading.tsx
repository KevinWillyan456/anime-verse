import { AnimeGridSkeleton } from '@/components/shared/skeletons'

export default function SeasonsLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="bg-muted mb-5 h-9 w-52 animate-pulse rounded" />
      <AnimeGridSkeleton count={24} />
    </div>
  )
}
