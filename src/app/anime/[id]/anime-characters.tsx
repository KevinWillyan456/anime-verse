import { Users } from 'lucide-react'

import type { CharacterRole } from '@/types/anime'

import { CharacterGrid } from '@/components/anime/character-grid'

interface AnimeCharactersProps {
  characters: CharacterRole[]
}

export function AnimeCharacters({ characters }: AnimeCharactersProps) {
  return (
    <section className="space-y-5">
      <h2 className="flex items-center gap-2 text-xl font-bold">
        <Users className="text-primary h-5 w-5" />
        Personagens ({characters.length})
      </h2>
      <CharacterGrid characters={characters} />
    </section>
  )
}
