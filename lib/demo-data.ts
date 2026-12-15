import type { Episode, Launch } from "./types";

/**
 * Fallbacks locais enquanto o WordPress não está conectado.
 * As matérias aprovadas ficam em lib/local-articles.ts.
 * Os lançamentos abaixo são apenas exemplos rotulados de agenda;
 * o episódio 071 é conteúdo real do podcast.
 */

export const DEMO_LAUNCHES: Launch[] = [
  {
    id: "demo-lanc-1",
    slug: "exemplo-de-lancamento",
    title: "Exemplo de lançamento (demonstração)",
    excerpt: "Cadastre lançamentos reais no WordPress em Lançamentos; eles aparecem aqui com data, tipo e plataforma.",
    type: "Filme",
    platform: "Cinema",
    category: "Filmes",
    isDemo: true,
  },
  {
    id: "demo-lanc-2",
    slug: "exemplo-de-lancamento-game",
    title: "Exemplo de lançamento de game (demonstração)",
    excerpt: "Item de exemplo da agenda. Substitua pelos próximos lançamentos que a equipe quiser acompanhar.",
    type: "Game",
    platform: "Console / PC",
    category: "Games",
    isDemo: true,
  },
  {
    id: "demo-lanc-3",
    slug: "exemplo-de-lancamento-serie",
    title: "Exemplo de estreia de série (demonstração)",
    excerpt: "Item de exemplo da agenda de lançamentos do portal.",
    type: "Série",
    platform: "Streaming",
    category: "Séries",
    isDemo: true,
  },
];

export const LOCAL_EPISODES: Episode[] = [
  {
    id: "ep-071",
    slug: "071-vingadores-doutor-destino",
    title: "071 - Vingadores: Doutor Destino – Trailer Final! O Que Assistir Antes do Filme?",
    number: "071",
    description:
      "Episódio do podcast CTRL+ALT+NERD sobre o trailer final de Vingadores: Doutor Destino e o que assistir antes do filme. Ouça no Spotify pelo player acima.",
    participants: "Lufe, Bruno e Dani",
    spotifyUrl: "https://open.spotify.com/show/7b6c82H9hRwRsrf5YpxS7h",
    publishedAt: "2026-12-04T12:00:00-03:00",
  },
];
