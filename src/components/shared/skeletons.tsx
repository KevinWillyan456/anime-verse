import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export function AnimeCardSkeleton() {
  return (
    <div className="group">
      <Skeleton className="aspect-[3/4] w-full rounded-xl" />
      <div className="mt-2 space-y-1.5 px-0.5">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-3 w-2/3" />
      </div>
    </div>
  )
}

export function AnimeGridSkeleton({ count = 12 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {Array.from({ length: count }).map((_, i) => (
        <AnimeCardSkeleton key={i} />
      ))}
    </div>
  )
}

export function CarouselSkeleton() {
  return (
    <div className="flex gap-4 overflow-hidden">
      {Array.from({ length: 6 }).map((_, i) => (
        <Skeleton
          className={cn('aspect-[3/4] min-w-[180px] shrink-0 rounded-xl', 'md:min-w-[200px]')}
          key={i}
        />
      ))}
    </div>
  )
}

export function DetailSkeleton() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-6 md:flex-row">
        <Skeleton className="aspect-[3/4] w-full max-w-[300px] shrink-0 rounded-2xl" />
        <div className="flex-1 space-y-4">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-5 w-1/3" />
          <div className="flex gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton className="h-7 w-20 rounded-full" key={i} />
            ))}
          </div>
          <Skeleton className="h-24 w-full" />
          <div className="flex gap-4">
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-10 w-32" />
          </div>
        </div>
      </div>
    </div>
  )
}

export function FilterBarSkeleton() {
  return (
    <div className="flex flex-wrap gap-3">
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton className="h-10 w-[130px] rounded-lg" key={i} />
      ))}
    </div>
  )
}

export function HeroSkeleton() {
  return (
    <div className="relative overflow-hidden rounded-2xl">
      <Skeleton className="h-[300px] w-full sm:h-[400px] lg:h-[500px]" />
      <div className="absolute right-0 bottom-0 left-0 p-6 sm:p-8 lg:p-12">
        <Skeleton className="mb-3 h-8 w-3/4 max-w-lg" />
        <Skeleton className="mb-2 h-4 w-1/3 max-w-xs" />
        <Skeleton className="mb-4 h-16 w-full max-w-xl" />
        <div className="flex gap-3">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>
    </div>
  )
}
