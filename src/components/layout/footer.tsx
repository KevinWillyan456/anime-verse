import { Film } from 'lucide-react'
import Link from 'next/link'

import { SITE_NAME } from '@/lib/constants'

export function Footer() {
  return (
    <footer className="border-border/50 bg-background border-t">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-muted-foreground flex items-center gap-2 text-sm">
          <Film className="text-primary h-4 w-4" />
          <span>
            {SITE_NAME} &copy; {new Date().getFullYear()}
          </span>
        </div>
        <nav
          aria-label="Links do rodapé"
          className="text-muted-foreground flex items-center gap-4 text-sm"
        >
          <Link className="hover:text-foreground transition-colors" href="/top">
            Top Anime
          </Link>
          <Link className="hover:text-foreground transition-colors" href="/seasons">
            Temporada Atual
          </Link>
          <a
            className="hover:text-foreground transition-colors"
            href="https://jikan.moe"
            rel="noopener noreferrer"
            target="_blank"
          >
            Jikan API
          </a>
        </nav>
      </div>
    </footer>
  )
}
