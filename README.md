<div align="center">
  <br />
  <img src="https://img.icons8.com/fluency/96/anime.png" alt="AnimeVerse Logo" width="80" />
  <h1>🎬 AnimeVerse</h1>
  <p>
    <strong>Catálogo de Animes — Descubra, Explore e Favorite</strong>
  </p>
  <p>
    <a href="#-sobre"><strong>Sobre</strong></a> ·
    <a href="#-funcionalidades"><strong>Funcionalidades</strong></a> ·
    <a href="#-tecnologias"><strong>Tecnologias</strong></a> ·
    <a href="#-como-iniciar"><strong>Como Iniciar</strong></a> ·
    <a href="#-estrutura"><strong>Estrutura</strong></a>
  </p>
  <br />
</div>

<div align="center">

![Next.js][next-badge]
![React 19][react-badge]
![TypeScript][typescript-badge]
![Tailwind CSS][tailwind-badge]
![Jikan API][jikan-badge]

</div>

---

## 📖 Sobre

**AnimeVerse** é um catálogo completo de animes construído com **Next.js 16** e **React 19**. Ele consome a [Jikan API](https://jikan.moe/) (API não-oficial do MyAnimeList) para fornecer informações atualizadas sobre milhares de animes.

O projeto foi inspirado visualmente em **Akame ga Kill**, com uma paleta de vermelhos profundos, pretos intensos e um glow sutil — criando uma experiência imersiva para os fãs de anime.

<br />

## ✨ Funcionalidades

|                            |                                                                                        |
| -------------------------- | -------------------------------------------------------------------------------------- |
| 🏠 **Home**                | Banner com destaque da temporada + carrossel de Trending + Top Rated + Temporada Atual |
| 🔍 **Busca Avançada**      | Filtros por gênero, tipo, status, nota mínima — com sincronização de URL               |
| 🏆 **Top Anime**           | Abas: Todos / Exibindo / Popularidade / Favoritos                                      |
| 📅 **Temporada Atual**     | Navegue pelos animes lançando agora com paginação                                      |
| 📄 **Detalhes**            | Sinopse, trailer, personagens, recomendações, informações completas                    |
| ❤️ **Favoritos**           | Salve seus animes favoritos (localStorage)                                             |
| 🌙 **Tema Dark/Light**     | Alternância suave entre temas                                                          |
| 📱 **Responsivo**          | Layout adaptável para desktop e mobile                                                 |
| ⚡ **Carregamento Rápido** | Skeletons, lazy loading e cache de 1 hora                                              |
| 🔗 **Compartilhar**        | Open Graph + Twitter Cards para compartilhar nas redes sociais                         |

<br />

## 🛠️ Tecnologias

<div align="center">

| Categoria        | Tecnologia                                                                        |
| ---------------- | --------------------------------------------------------------------------------- |
| **Framework**    | [Next.js 16](https://nextjs.org/) com App Router                                  |
| **Biblioteca**   | [React 19](https://react.dev/)                                                    |
| **Linguagem**    | [TypeScript](https://www.typescriptlang.org/)                                     |
| **Estilização**  | [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) |
| **Ícones**       | [Lucide React](https://lucide.dev/)                                               |
| **Notificações** | [Sonner](https://sonner.emilkowal.ski/)                                           |
| **Fonte**        | [Inter](https://rsms.me/inter/) via Google Fonts                                  |
| **API**          | [Jikan API v4](https://jikan.moe/) (MyAnimeList)                                  |
| **Linter**       | ESLint + Prettier + Perfectionist                                                 |
| **Cache**        | `revalidate: 3600` (1 hora)                                                       |

</div>

<br />

## 🚀 Como Iniciar

### Pré-requisitos

- **Node.js** 18+
- **pnpm** 8+
  ```bash
  npm install -g pnpm
  ```

### Instalação

```bash
# Clone o repositório
git clone https://github.com/KevinWillyan456/anime-verse.git
cd anime-verse

# Instale as dependências
pnpm install

# Inicie o servidor de desenvolvimento
pnpm dev
```

Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

### Scripts Disponíveis

| Comando         | Descrição                                          |
| --------------- | -------------------------------------------------- |
| `pnpm dev`      | Inicia o servidor de desenvolvimento               |
| `pnpm build`    | Gera a build de produção                           |
| `pnpm start`    | Inicia o servidor de produção                      |
| `pnpm check:ts` | Verifica tipos do TypeScript                       |
| `pnpm lint`     | Executa ESLint                                     |
| `pnpm format`   | Formata o código com Prettier                      |
| `pnpm check`    | Executa todas as verificações (ts + lint + format) |
| `pnpm fix`      | Corrige formatação e lint automaticamente          |

<br />

## 🗂️ Estrutura

```
src/
├── app/                    # Páginas (App Router)
│   ├── anime/[id]/        # Detalhes do anime
│   ├── search/            # Busca com filtros
│   ├── seasons/           # Temporada atual
│   ├── top/               # Top anime
│   ├── page.tsx           # Home
│   ├── layout.tsx         # Layout raiz
│   └── globals.css        # Estilos globais
│
├── components/
│   ├── anime/             # AnimeCard, AnimeGrid, CharacterGrid, etc.
│   ├── home/              # HeroHome, TrendingCarousel, seções da home
│   ├── layout/            # Navbar, Footer
│   ├── shared/            # SectionHeader, Skeletons
│   └── ui/                # Componentes shadcn/ui
│
├── lib/
│   ├── jikan.ts           # Cliente da API Jikan (server actions)
│   ├── queries.ts         # Funções de consulta
│   ├── constants.ts       # Constantes (nav, filtros, site name)
│   ├── theme-context.tsx  # Tema dark/light customizado
│   └── utils.ts           # Utilitários (cn)
│
├── hooks/
│   ├── use-favorites.ts   # Gerenciamento de favoritos
│   └── use-debounce.ts    # Debounce hook
│
└── types/
    └── anime.ts           # Tipos TypeScript da API Jikan
```

<br />

## 🎨 Design

- **Tema Dark** padrão com alternância para **Light**
- Paleta inspirada em Akame ga Kill: vermelhos intensos (`#dc2626`), pretos (`#09090b`), glow sutil
- Gradientes escuros no background com manchas vermelhas nas bordas
- Cards com efeito glow ao hover
- Scrollbar customizada e transições suaves
- Esqueletos de carregamento (skeletons) em todas as seções

<br />

## 📡 API

Este projeto utiliza a **[Jikan API v4](https://docs.api.jikan.moe/)** — uma API pública e gratuita que fornece dados do MyAnimeList.

### Endpoints utilizados

| Endpoint                      | Uso                |
| ----------------------------- | ------------------ |
| `/anime/{id}`                 | Detalhes do anime  |
| `/anime/{id}/full`            | Detalhes completos |
| `/anime/{id}/characters`      | Personagens        |
| `/anime/{id}/recommendations` | Recomendações      |
| `/top/anime`                  | Top animes         |
| `/seasons/now`                | Temporada atual    |
| `/anime`                      | Busca com filtros  |
| `/genres/anime`               | Lista de gêneros   |

> ⚡ **Cache**: As requisições são cacheadas por **1 hora** (revalidate: 3600).

<br />

## 📄 Licença

Este projeto é de código aberto e foi desenvolvido para fins educacionais. Os dados são fornecidos pela [Jikan API](https://jikan.moe/) e pertencem ao [MyAnimeList](https://myanimelist.net/).

<br />

---

<div align="center">
  <p>Feito com ❤️ por um fã de animes</p>
  <p>
    <sub>AnimeVerse &copy; 2026</sub>
  </p>
</div>

<!-- Badges -->

[next-badge]: https://img.shields.io/badge/Next.js%2016-000000?style=for-the-badge&logo=nextdotjs&logoColor=white
[react-badge]: https://img.shields.io/badge/React%2019-61DAFB?style=for-the-badge&logo=react&logoColor=black
[typescript-badge]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[tailwind-badge]: https://img.shields.io/badge/Tailwind%20CSS%20v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white
[jikan-badge]: https://img.shields.io/badge/Jikan%20API-E4405F?style=for-the-badge&logo=myanimelist&logoColor=white
