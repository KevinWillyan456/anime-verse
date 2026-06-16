'use client'

import { Film, Menu, Moon, Search, Sun, X } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { NAV_LINKS } from '@/lib/constants'
import { useTheme } from '@/lib/theme-context'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { setTheme, theme } = useTheme()
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
      setIsMenuOpen(false)
    }
  }

  return (
    <header className="border-border/50 bg-background/80 fixed top-0 right-0 left-0 z-50 border-b backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          className="hover:text-primary flex items-center gap-2 text-lg font-bold tracking-tight transition-colors"
          href="/"
        >
          <Film className="text-primary h-5 w-5" />
          <span className="hidden sm:inline">AnimeVerse</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              className="text-muted-foreground hover:bg-accent hover:text-foreground rounded-md px-3 py-2 text-sm font-medium transition-colors"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Search + Theme Toggle */}
        <div className="hidden items-center gap-3 md:flex">
          <form className="relative" onSubmit={handleSearch} role="search">
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
            <input
              aria-label="Buscar animes"
              className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary h-9 w-48 rounded-lg border py-1 pr-3 pl-9 text-sm focus:ring-1 focus:outline-none lg:w-64"
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar animes..."
              type="search"
              value={searchQuery}
            />
          </form>
          <Button
            aria-label="Alternar tema"
            className="text-muted-foreground hover:text-foreground"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            size="icon"
            variant="ghost"
          >
            <Sun className="h-4 w-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
            <Moon className="absolute h-4 w-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          className="flex items-center gap-2 md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          type="button"
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'border-border/50 bg-background/95 border-t backdrop-blur-xl md:hidden',
          isMenuOpen ? 'block' : 'hidden',
        )}
      >
        <nav aria-label="Navegação mobile" className="flex flex-col gap-1 p-4">
          {NAV_LINKS.map((link) => (
            <Link
              className="text-muted-foreground hover:bg-accent hover:text-foreground rounded-md px-3 py-2 text-sm font-medium transition-colors"
              href={link.href}
              key={link.href}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <form className="relative mt-2" onSubmit={handleSearch} role="search">
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
            <input
              aria-label="Buscar animes"
              className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary w-full rounded-lg border py-2 pr-3 pl-9 text-sm focus:ring-1 focus:outline-none"
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar animes..."
              type="search"
              value={searchQuery}
            />
          </form>
          <Button
            className="text-muted-foreground mt-1 justify-start"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            size="sm"
            variant="ghost"
          >
            <Sun className="mr-2 h-4 w-4 dark:hidden" />
            <Moon className="mr-2 hidden h-4 w-4 dark:inline" />
            <span className="dark:hidden">Modo Escuro</span>
            <span className="hidden dark:inline">Modo Claro</span>
          </Button>
        </nav>
      </div>
    </header>
  )
}
