'use client'

import { Loader2 } from 'lucide-react'

import { Button } from '@/components/ui/button'

interface LoadMoreProps {
  hasNextPage: boolean
  isLoading: boolean
  onLoadMore: () => void
}

export function LoadMore({ hasNextPage, isLoading, onLoadMore }: LoadMoreProps) {
  if (!hasNextPage) return null

  return (
    <div className="flex justify-center py-8">
      <Button
        className="min-w-[180px]"
        disabled={isLoading}
        onClick={onLoadMore}
        size="lg"
        variant="outline"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Carregando...
          </>
        ) : (
          'Carregar mais'
        )}
      </Button>
    </div>
  )
}
