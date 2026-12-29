import { DEMO_LAUNCHES } from "./demo-data";
import { dedupeLaunches } from "./launches";
import { getPodcastEpisodes } from "./podcast";
import { LOCAL_ARTICLES } from "./local-articles";
import { CATEGORIES, stripHtml } from "./site";
import { TWEET_EMBED_MARKER, YOUTUBE_EMBED_MARKER, type Article, type Category, type Episode, type Launch } from "./types";

/**
 * Integração com o WordPress headless via REST API.
 * Configure NEXT_PUBLIC_WORDPRESS_API_URL, ex.: https://cms.seudominio.com.br/wp-json
 * Sem configuração (ou se a API falhar/não tiver posts), as matérias usam
 * o fallback local aprovado em lib/local-articles.ts. Quando a API retorna
 * posts, eles prevalecem. Lançamentos sem API continuam exemplos rotulados.
 */

const API = (process.env.NEXT_PUBLIC_WORDPRESS_API_URL || "").replace(/\/$/, "");

export const isWordPressConfigured = Boolean(API);

type WpMeta = Record<string, unknown>;

interface WpTerm {
  id: number;
  name: string;
  slug: string;
  taxonomy: string;
}

interface WpPost {
  id: number;
  slug: string;
  date: string;
  modified?: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  meta?: WpMeta;
  _embedded?: {
    author?: Array<{ name: string }>;
    "wp:featuredmedia"?: Array<{ source_url?: string; alt_text?: string }>;
    "wp:term"?: WpTerm[][];
  };
}

function metaString(meta: WpMeta | undefined, key: string): string | undefined {
  const v = meta?.[key];
  if (typeof v === "string" && v.trim()) return v;
  if (typeof v === "number") return String(v);
  return undefined;
}

function metaBool(meta: WpMeta | undefined, key: string): boolean {
  const v = meta?.[key];
  return v === true || v === 1 || v === "1" || v === "sim" || v === "true";
}

async function wpFetch<T>(path: string): Promise<T | null> {
  if (!API) return null;
  try {
    const res = await fetch(`${API}${path}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

function withEmbedMarker(html: string, marker: string, afterParagraph?: number): string {
  if (afterParagraph === undefined || afterParagraph < 0) return html;
  let seen = -1;
  return html.replace(/<\/p>/g, (match) => (++seen === afterParagraph ? `${match}\n${marker}` : match));
}

function metaNumber(meta: WpMeta | undefined, key: string): number | undefined {
  const v = metaString(meta, key);
  return v !== undefined ? Number(v) : undefined;
}

function mapPost(post: WpPost): Article {
  const terms = (post._embedded?.["wp:term"] || []).flat();
  const categories: Category[] = terms
    .filter((t) => t.taxonomy === "category")
    .map((t) => ({ id: t.id, name: t.name, slug: t.slug }));
  const tags = terms.filter((t) => t.taxonomy === "post_tag").map((t) => t.name);
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  const related = metaString(post.meta, "can_relacionadas");
  return {
    id: post.id,
    slug: post.slug,
    title: stripHtml(post.title.rendered),
    subtitle: metaString(post.meta, "can_subtitulo"),
    excerpt: stripHtml(post.excerpt.rendered),
    contentHtml: withEmbedMarker(
      withEmbedMarker(
        post.content.rendered,
        TWEET_EMBED_MARKER,
        metaNumber(post.meta, "can_tweet_after_paragraph"),
      ),
      YOUTUBE_EMBED_MARKER,
      metaNumber(post.meta, "can_youtube_after_paragraph"),
    ),
    imageUrl: media?.source_url,
    imageAlt: media?.alt_text || stripHtml(post.title.rendered),
    author: post._embedded?.author?.[0]?.name || "Equipe CTRL+ALT+NERD",
    categories: categories.length ? categories : [CATEGORIES[0]],
    tags,
    publishedAt: post.date,
    updatedAt: post.modified,
    source: metaString(post.meta, "can_fonte"),
    isRumor: metaBool(post.meta, "can_rumor"),
    youtubeUrl: metaString(post.meta, "can_youtube_url"),
    youtubeAfterParagraph: metaNumber(post.meta, "can_youtube_after_paragraph"),
    tweetUrl: metaString(post.meta, "can_tweet_url"),
    tweetAfterParagraph: metaNumber(post.meta, "can_tweet_after_paragraph"),
    relatedSlugs: related ? related.split(",").map((s) => s.trim()).filter(Boolean) : undefined,
  };
}

const ARTICLE_AUTHORS: Record<string, string> = {
  "pigeons-must-die-analise-nota-7": "Bruno Godoy",
  "vingadores-doutor-destino-primeiras-impressoes-bruno-video": "Bruno",
  "harry-potter-serie-primeiras-impressoes-dani-video": "Dani",
};
/** Regra editorial (Lufe, 2026-12-23): autor geral Lufe; Bruno/Dani só nas críticas deles. */
export function withEditorialAuthor(article: Article): Article {
  return { ...article, author: ARTICLE_AUTHORS[article.slug] ?? "Lufe" };
}
const withAuthors = (articles: Article[]) => articles.map(withEditorialAuthor);

export async function getArticles(limit = 24): Promise<Article[]> {
  const posts = await wpFetch<WpPost[]>(`/wp/v2/posts?per_page=${limit}&_embed=1`);
  if (!posts?.length) return withAuthors(LOCAL_ARTICLES);
  return withAuthors(posts.map(mapPost));
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const posts = await wpFetch<WpPost[]>(`/wp/v2/posts?slug=${encodeURIComponent(slug)}&_embed=1`);
  if (posts?.length) return withEditorialAuthor(mapPost(posts[0]));
  // Se a API respondeu (mesmo vazia), ela é a fonte da verdade para o slug.
  // O fallback local entra apenas sem WordPress configurado ou com falha da API.
  if (posts) return null;
  const found = LOCAL_ARTICLES.find((a) => a.slug === slug); return found ? withEditorialAuthor(found) : null;
}

export async function getArticlesByCategory(slug: string): Promise<Article[]> {
  if (API) {
    const cats = await wpFetch<Array<{ id: number }>>(`/wp/v2/categories?slug=${encodeURIComponent(slug)}`);
    if (cats?.length) {
      const posts = await wpFetch<WpPost[]>(
        `/wp/v2/posts?categories=${cats[0].id}&per_page=24&_embed=1`,
      );
      if (posts) return withAuthors(posts.map(mapPost));
    }
  }
  return withAuthors(LOCAL_ARTICLES.filter((a) => a.categories.some((c) => c.slug === slug)));
}

export function normalizeSearchText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function searchScore(article: Article, terms: string[]): number {
  const fields: Array<[string, number]> = [
    [article.title, 10],
    [article.subtitle || "", 6],
    [article.categories.map((c) => c.name).join(" "), 5],
    [article.tags.join(" "), 5],
    [article.excerpt, 3],
    [stripHtml(article.contentHtml), 1],
  ];
  let score = 0;
  for (const term of terms) {
    let matched = false;
    for (const [text, weight] of fields) {
      if (normalizeSearchText(text).includes(term)) {
        score += weight;
        matched = true;
      }
    }
    if (!matched) return 0; // todos os termos precisam aparecer em algum campo
  }
  return score;
}

export async function searchArticles(query: string): Promise<Article[]> {
  const q = query.trim().slice(0, 120);
  if (!q) return [];
  const posts = await wpFetch<WpPost[]>(
    `/wp/v2/posts?search=${encodeURIComponent(q)}&per_page=24&_embed=1`,
  );
  const pool = withAuthors(posts ? posts.map(mapPost) : LOCAL_ARTICLES);
  const terms = normalizeSearchText(q).split(" ").filter(Boolean);
  if (!terms.length) return [];
  return pool
    .map((article) => ({ article, score: searchScore(article, terms) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || b.article.publishedAt.localeCompare(a.article.publishedAt))
    .map((item) => item.article);
}

/** Termos sugeridos na busca: categorias + tags mais frequentes das matérias. */
export async function getSearchSuggestions(limit = 8): Promise<string[]> {
  const articles = await getArticles(50);
  const counts = new Map<string, number>();
  for (const article of articles) {
    for (const tag of article.tags) counts.set(tag, (counts.get(tag) || 0) + 1);
  }
  const topTags = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([tag]) => tag.replace(/-/g, " "));
  return [...new Set([...CATEGORIES.map((c) => c.name), ...topTags])].slice(0, limit);
}

export async function getRelatedArticles(article: Article, limit = 3): Promise<Article[]> {
  const all = await getArticles(24);
  // can_relacionadas guarda IDs do WordPress separados por vírgula;
  // aceitamos também slugs, para flexibilidade editorial.
  const wanted = new Set(article.relatedSlugs || []);
  const isWanted = (a: Article) => wanted.has(a.slug) || wanted.has(String(a.id));
  const explicit = all.filter((a) => isWanted(a) && a.slug !== article.slug);
  const sameCategory = all.filter(
    (a) =>
      a.slug !== article.slug &&
      !isWanted(a) &&
      a.categories.some((c) => article.categories.some((ac) => ac.slug === c.slug)),
  );
  return [...explicit, ...sameCategory].slice(0, limit);
}

export async function getLaunches(): Promise<Launch[]> {
  const items = await wpFetch<WpPost[]>(`/wp/v2/lancamentos?per_page=50&_embed=1&orderby=date&order=asc`);
  if (!items?.length) return dedupeLaunches(DEMO_LAUNCHES);
  return dedupeLaunches(items.map((item) => ({
    id: item.id,
    slug: item.slug,
    title: stripHtml(item.title.rendered),
    excerpt: stripHtml(item.excerpt.rendered),
    imageUrl: item._embedded?.["wp:featuredmedia"]?.[0]?.source_url,
    date: metaString(item.meta, "can_data_lancamento"),
    type: metaString(item.meta, "can_tipo"),
    platform: metaString(item.meta, "can_plataforma"),
  })));
}

export async function getEpisodes(): Promise<Episode[]> {
  const items = await wpFetch<WpPost[]>(`/wp/v2/episodios?per_page=50&_embed=1`);
  if (items?.length) {
    return items.map((item) => ({
      id: item.id,
      slug: item.slug,
      title: stripHtml(item.title.rendered),
      number: metaString(item.meta, "can_numero"),
      description: stripHtml(item.excerpt.rendered) || stripHtml(item.content.rendered),
      imageUrl: item._embedded?.["wp:featuredmedia"]?.[0]?.source_url,
      participants: metaString(item.meta, "can_participantes"),
      spotifyUrl: metaString(item.meta, "can_spotify_url"),
      youtubeUrl: metaString(item.meta, "can_youtube_url"),
      publishedAt: metaString(item.meta, "can_data_publicacao") || item.date,
    }));
  }
  // Sem WordPress: lista completa e atualizada pelo RSS público do podcast.
  return getPodcastEpisodes();
}
