import type { ReactNode } from 'react'

import Link from 'next/link'

import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  action?: {
    href: string
    label: string
  }
  children?: ReactNode
  className?: string
  subtitle?: string
  title: React.ReactNode | string
}

export function SectionHeader({
  action,
  children,
  className,
  subtitle,
  title,
}: SectionHeaderProps) {
  return (
    <div className={cn('flex items-end justify-between', className)}>
      <div>
        <h2 className="text-foreground text-2xl font-bold tracking-tight">{title}</h2>
        {subtitle && <p className="text-muted-foreground mt-1 text-sm">{subtitle}</p>}
        {children}
      </div>
      {action && (
        <Link
          className="text-primary hover:text-primary/80 text-sm font-medium transition-colors hover:underline"
          href={action.href}
        >
          {action.label} &rarr;
        </Link>
      )}
    </div>
  )
}
