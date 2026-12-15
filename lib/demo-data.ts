import type { Episode, Launch } from "./types";

/**
 * Fallbacks locais enquanto o WordPress não está conectado.
 * As matérias aprovadas ficam em lib/local-articles.ts.
 * Os lançamentos abaixo são reais e ligados às matérias aprovadas;
 * os episódios 071 e 072 são conteúdo real do podcast (fallback se o RSS falhar).
 */

export const DEMO_LAUNCHES: Launch[] = [
  {
    id: "launch-vingadores-doutor-destino",
    slug: "vingadores-doutor-destino",
    title: "Vingadores: Doutor Destino",
    excerpt: "Primeiras sessões e estreia do novo filme dos Vingadores no Brasil.",
    imageUrl: "/api/capas/vingadores-doutor-destino-primeiras-reacoes-critica-dividida?v=20261215",
    date: "2026-12-16T00:01:00-03:00",
    type: "Filme",
    platform: "Cinema",
    category: "Filmes",
    articleSlug: "vingadores-doutor-destino-primeiras-reacoes-critica-dividida",
  },
  {
    id: "launch-resident-evil-hbo-max",
    slug: "resident-evil-hbo-max",
    title: "Resident Evil na HBO Max",
    excerpt: "Novo filme da franquia de terror chega ao streaming.",
    imageUrl: "/api/capas/resident-evil-ganha-novo-filme-na-hbo-max-nesta-sexta?v=20261215",
    date: "2026-12-18T12:00:00-03:00",
    type: "Filme",
    platform: "HBO Max",
    category: "Terror",
    articleSlug: "resident-evil-ganha-novo-filme-na-hbo-max-nesta-sexta",
  },
  {
    id: "launch-rebuild-of-evangelion-netflix",
    slug: "rebuild-of-evangelion-netflix",
    title: "Rebuild of Evangelion na Netflix",
    excerpt: "Os quatro filmes da saga entram no catálogo.",
    imageUrl: "/api/capas/rebuild-of-evangelion-quatro-filmes-netflix?v=20261215",
    date: "2026-12-18T12:00:00-03:00",
    type: "Anime",
    platform: "Netflix",
    category: "Animes",
    articleSlug: "rebuild-of-evangelion-quatro-filmes-netflix",
  },
  {
    id: "launch-jump-festa-2027",
    slug: "jump-festa-2027",
    title: "Jump Festa 2027",
    excerpt: "Fim de semana de anúncios dos animes da Shonen Jump.",
    imageUrl: "/api/capas/jump-festa-2027-vem-ai-o-fim-de-semana-que-promete-mexer-com-os-animes-da-shonen-jump?v=20261215",
    date: "2026-12-19T12:00:00-03:00",
    type: "Evento",
    platform: "YouTube",
    category: "Animes",
    articleSlug: "jump-festa-2027-vem-ai-o-fim-de-semana-que-promete-mexer-com-os-animes-da-shonen-jump",
  },
  {
    id: "launch-cliff-booth-netflix",
    slug: "cliff-booth-netflix",
    title: "Cliff Booth na Netflix",
    excerpt: "Filme de David Fincher com roteiro de Quentin Tarantino.",
    imageUrl: "/api/capas/cliff-booth-fincher-tarantino-netflix-23-dezembro?v=20261215",
    date: "2026-12-23T12:00:00-03:00",
    type: "Filme",
    platform: "Netflix",
    category: "Filmes",
    articleSlug: "cliff-booth-fincher-tarantino-netflix-23-dezembro",
  },
  {
    id: "launch-emily-em-paris-final",
    slug: "emily-em-paris-final",
    title: "Emily em Paris: temporada final",
    excerpt: "A despedida da série chega à Netflix.",
    imageUrl: "/api/capas/emily-em-paris-temporada-final-netflix-24-dezembro?v=20261215",
    date: "2026-12-24T12:00:00-03:00",
    type: "Série",
    platform: "Netflix",
    category: "Séries",
    articleSlug: "emily-em-paris-temporada-final-netflix-24-dezembro",
  },
  {
    id: "launch-harry-potter-serie",
    slug: "harry-potter-serie",
    title: "Série de Harry Potter",
    excerpt: "Estreia com dois episódios no Natal.",
    imageUrl: "/api/capas/harry-potter-serie-hbo-estreia-natal-trailer-final?v=20261215",
    date: "2026-12-25T12:00:00-03:00",
    type: "Série",
    platform: "HBO",
    category: "Séries",
    articleSlug: "harry-potter-serie-hbo-estreia-natal-trailer-final",
  },
  {
    id: "launch-grotesqqque-netflix",
    slug: "grotesqqque-netflix",
    title: "GROTESQQQUE na Netflix",
    excerpt: "Filme da CloverWorks estreia mundialmente no Natal.",
    imageUrl: "/api/capas/grotesqqque-netflix-natal-cloverworks?v=20261215",
    date: "2026-12-25T12:00:00-03:00",
    type: "Anime",
    platform: "Netflix",
    category: "Animes",
    articleSlug: "grotesqqque-netflix-natal-cloverworks",
  },
  {
    id: "launch-spirit-circle-crunchyroll",
    slug: "spirit-circle-crunchyroll",
    title: "Spirit Circle na Crunchyroll",
    excerpt: "Sete episódios chegam de uma vez.",
    imageUrl: "/api/capas/spirit-circle-estreia-27-dezembro-sete-episodios?v=20261215",
    date: "2026-12-27T12:00:00-03:00",
    type: "Anime",
    platform: "Crunchyroll",
    category: "Animes",
    articleSlug: "spirit-circle-estreia-27-dezembro-sete-episodios",
  }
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
  {
    id: "ep-072",
    slug: "072-marvel-ccxp-26",
    title: "072 - Marvel na CCXP 26: Tudo Sobre o Painel de Vingadores: Doutor Destino!",
    number: "072",
    description:
      "Episódio do podcast CTRL+ALT+NERD sobre o painel da Marvel na CCXP 26 e Vingadores: Doutor Destino. Ouça no Spotify pelo player acima.",
    spotifyUrl: "https://open.spotify.com/show/7b6c82H9hRwRsrf5YpxS7h",
    publishedAt: "2026-12-11T12:00:00-03:00",
  },
];
