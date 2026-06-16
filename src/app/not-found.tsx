import { Film } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <div className="bg-muted mb-6 flex h-20 w-20 items-center justify-center rounded-full">
        <Film className="text-muted-foreground h-10 w-10" />
      </div>
      <h1 className="text-foreground text-4xl font-bold">404</h1>
      <p className="text-muted-foreground mt-2 text-lg">Página não encontrada</p>
      <p className="text-muted-foreground mt-1 text-sm">
        O anime ou página que você procura não existe ou foi removido.
      </p>
      <div className="mt-8 flex gap-3">
        <Button asChild>
          <Link href="/">Voltar ao Início</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/search">Buscar Animes</Link>
        </Button>
      </div>
    </div>
  )
}
