import type { LucideIcon } from 'lucide-react'

import { SearchX } from 'lucide-react'

import { cn } from '@/lib/utils'

interface EmptyStateProps {
  className?: string
  description?: string
  icon?: LucideIcon
  title: string
}

export function EmptyState({
  className,
  description,
  icon: Icon = SearchX,
  title,
}: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-16 text-center', className)}>
      <div className="bg-muted mb-4 flex h-16 w-16 items-center justify-center rounded-full">
        <Icon className="text-muted-foreground h-8 w-8" />
      </div>
      <h3 className="text-foreground text-lg font-semibold">{title}</h3>
      {description && <p className="text-muted-foreground mt-1 max-w-sm text-sm">{description}</p>}
    </div>
  )
}
