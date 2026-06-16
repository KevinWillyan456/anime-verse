'use client'

import { useCallback, useState } from 'react'

const FAVORITES_KEY = 'animeverse-favorites'

export function useFavorites() {
  const [favorites, setFavoritesState] = useState<number[]>(getInitialFavorites)

  const toggleFavorite = useCallback((id: number) => {
    setFavoritesState((prev) => {
      const newFavorites = prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites))
      } catch {
        // localStorage not available
      }
      return newFavorites
    })
  }, [])

  const isFavorite = useCallback((id: number) => favorites.includes(id), [favorites])

  return { favorites, isFavorite, toggleFavorite }
}

function getInitialFavorites(): number[] {
  try {
    const stored = localStorage.getItem(FAVORITES_KEY)
    if (stored) {
      return JSON.parse(stored) as number[]
    }
  } catch {
    // localStorage not available
  }
  return []
}
