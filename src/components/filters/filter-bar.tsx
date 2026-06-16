'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'

import type { GenreList } from '@/types/anime'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ANIME_STATUS_OPTIONS, ANIME_TYPE_OPTIONS } from '@/lib/constants'

interface FilterBarProps {
  genres: GenreList[]
}

export function FilterBar({ genres }: FilterBarProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const currentGenre = searchParams.get('genres') || ''
  const currentType = searchParams.get('type') || ''
  const currentStatus = searchParams.get('status') || ''
  const currentMinScore = searchParams.get('min_score') || ''

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString())
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
      params.set('page', '1')
      router.push(`/search?${params.toString()}`)
    },
    [router, searchParams],
  )

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Genre Filter */}
      <Select onValueChange={(value) => updateFilter('genres', value)} value={currentGenre}>
        <SelectTrigger aria-label="Filtrar por gênero" className="w-[160px]">
          <SelectValue placeholder="Gênero" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos os gêneros</SelectItem>
          {genres.map((genre) => (
            <SelectItem key={genre.mal_id} value={String(genre.mal_id)}>
              {genre.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Type Filter */}
      <Select onValueChange={(value) => updateFilter('type', value)} value={currentType}>
        <SelectTrigger aria-label="Filtrar por tipo" className="w-[130px]">
          <SelectValue placeholder="Tipo" />
        </SelectTrigger>
        <SelectContent>
          {ANIME_TYPE_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Status Filter */}
      <Select onValueChange={(value) => updateFilter('status', value)} value={currentStatus}>
        <SelectTrigger aria-label="Filtrar por status" className="w-[140px]">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          {ANIME_STATUS_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Score Filter */}
      <Select onValueChange={(value) => updateFilter('min_score', value)} value={currentMinScore}>
        <SelectTrigger aria-label="Filtrar por pontuação mínima" className="w-[130px]">
          <SelectValue placeholder="Nota mín." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Qualquer nota</SelectItem>
          {[9, 8, 7, 6, 5, 4, 3, 2, 1].map((score) => (
            <SelectItem key={score} value={String(score)}>
              {score}+
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
