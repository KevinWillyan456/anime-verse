import Image from 'next/image'

import type { CharacterRole } from '@/types/anime'

interface CharacterGridProps {
  characters: CharacterRole[]
}

export function CharacterGrid({ characters }: CharacterGridProps) {
  if (characters.length === 0) return null

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {characters.slice(0, 15).map((char) => (
        <div
          className="group border-border/50 bg-card hover:border-primary/30 hover:shadow-glow-red relative overflow-hidden rounded-xl border transition-all duration-300"
          key={char.character.mal_id}
        >
          <div className="relative aspect-[3/4]">
            <Image
              alt={char.character.name}
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              fill
              loading="lazy"
              sizes="(max-width: 640px) 50vw, 20vw"
              src={char.character.images.webp.image_url || char.character.images.jpg.image_url}
            />
            <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-2">
              <span className="bg-primary/80 rounded px-1.5 py-0.5 text-[10px] font-medium text-white">
                {char.role}
              </span>
            </div>
          </div>
          <div className="p-2">
            <p className="text-foreground line-clamp-1 text-xs font-medium">
              {char.character.name}
            </p>
            {char.voice_actors.length > 0 && (
              <p className="text-muted-foreground line-clamp-1 text-[10px]">
                {char.voice_actors[0].person.name}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
