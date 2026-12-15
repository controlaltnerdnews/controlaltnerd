import { CATEGORIES } from "./site";
import type { Article, Episode, Launch } from "./types";

/**
 * Conteúdo de DEMONSTRAÇÃO.
 * Estes itens existem apenas para mostrar o layout enquanto o WordPress
 * não está conectado. Não são notícias reais e devem ser substituídos
 * pelas matérias publicadas no painel (veja documentation/).
 */

function demoArticle(
  slug: string,
  categorySlug: string,
  title: string,
  subtitle: string,
  day: string,
): Article {
  const category = CATEGORIES.find((c) => c.slug === categorySlug) ?? CATEGORIES[0];
  return {
    id: `demo-${slug}`,
    slug,
    title,
    subtitle,
    excerpt:
      "Texto de exemplo para demonstrar como a chamada da matéria aparece na home e nas páginas de categoria. Substitua publicando uma notícia real no WordPress.",
    contentHtml: `
      <p><strong>Conteúdo de demonstração.</strong> Esta é uma matéria de exemplo, criada apenas para mostrar a estrutura da página: manchete, subtítulo, imagem de destaque, autor, data, categorias, tags, fonte e matérias relacionadas.</p>
      <p>Quando o WordPress estiver conectado (variável <code>NEXT_PUBLIC_WORDPRESS_API_URL</code>), esta página passa a exibir automaticamente as notícias publicadas no painel por Lufe, Gil e Dani — sem precisar mexer no código.</p>
      <h2>Como publicar de verdade</h2>
      <p>No painel do WordPress, crie uma notícia, escreva o subtítulo, escolha a categoria, adicione a imagem de destaque e clique em publicar. O manual completo está na pasta <em>documentation</em> do projeto.</p>
      <p>Nenhuma informação desta página de exemplo deve ser tratada como notícia.</p>`,
    author: "Equipe CTRL+ALT+NERD",
    categories: [category],
    tags: ["demonstração", category.name.toLowerCase()],
    publishedAt: day,
    source: "Exemplo editorial",
    isDemo: true,
  };
}

export const DEMO_ARTICLES: Article[] = [
  demoArticle(
    "exemplo-manchete-de-cinema",
    "filmes",
    "Exemplo de manchete de cinema: assim vai aparecer a matéria em destaque",
    "Subtítulo de demonstração para mostrar o espaço de resumo da notícia na home e na página da matéria.",
    "2026-12-14T10:00:00-03:00",
  ),
  demoArticle(
    "exemplo-materia-de-series",
    "series",
    "Exemplo de matéria de séries para demonstrar o bloco da categoria",
    "Quando houver notícias reais de séries no WordPress, elas ocupam este espaço automaticamente.",
    "2026-12-13T18:00:00-03:00",
  ),
  demoArticle(
    "exemplo-materia-de-games",
    "games",
    "Exemplo de matéria de games: lançamento, review ou guia entram aqui",
    "Demonstração de chamada editorial da categoria Games.",
    "2026-12-13T12:00:00-03:00",
  ),
  demoArticle(
    "exemplo-materia-de-quadrinhos",
    "quadrinhos",
    "Exemplo de matéria de quadrinhos para o bloco de HQs e mangás",
    "Demonstração de chamada editorial da categoria Quadrinhos.",
    "2026-12-12T18:00:00-03:00",
  ),
  demoArticle(
    "exemplo-materia-de-animes",
    "animes",
    "Exemplo de matéria de animes: temporadas e filmes em um só lugar",
    "Demonstração de chamada editorial da categoria Animes.",
    "2026-12-12T12:00:00-03:00",
  ),
  demoArticle(
    "exemplo-materia-de-terror",
    "terror",
    "Exemplo de matéria de terror para demonstrar a editoria de horror",
    "Demonstração de chamada editorial da categoria Terror.",
    "2026-12-11T20:00:00-03:00",
  ),
  demoArticle(
    "exemplo-materia-de-tecnologia",
    "tecnologia",
    "Exemplo de matéria de tecnologia ligada ao entretenimento",
    "Demonstração de chamada editorial da categoria Tecnologia.",
    "2026-12-11T12:00:00-03:00",
  ),
  demoArticle(
    "exemplo-bastidores-do-podcast",
    "podcast",
    "Exemplo de matéria de bastidores do podcast CTRL+ALT+NERD",
    "Demonstração de como episódios e bastidores podem virar notícia no portal.",
    "2026-12-10T12:00:00-03:00",
  ),
];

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

export const DEMO_EPISODES: Episode[] = [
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
