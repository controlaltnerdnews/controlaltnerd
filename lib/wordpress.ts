import { DEMO_LAUNCHES, LOCAL_EPISODES } from "./demo-data";
import { LOCAL_ARTICLES } from "./local-articles";
import { CATEGORIES, stripHtml } from "./site";
import type { Article, Category, Episode, Launch } from "./types";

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
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(8000),
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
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
    contentHtml: post.content.rendered,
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
    relatedSlugs: related ? related.split(",").map((s) => s.trim()).filter(Boolean) : undefined,
  };
}

export async function getArticles(limit = 24): Promise<Article[]> {
  const posts = await wpFetch<WpPost[]>(`/wp/v2/posts?per_page=${limit}&_embed=1`);
  if (!posts?.length) return LOCAL_ARTICLES;
  return posts.map(mapPost);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const posts = await wpFetch<WpPost[]>(`/wp/v2/posts?slug=${encodeURIComponent(slug)}&_embed=1`);
  if (posts?.length) return mapPost(posts[0]);
  // Se a API respondeu (mesmo vazia), ela é a fonte da verdade para o slug.
  // O fallback local entra apenas sem WordPress configurado ou com falha da API.
  if (posts) return null;
  return LOCAL_ARTICLES.find((a) => a.slug === slug) ?? null;
}

export async function getArticlesByCategory(slug: string): Promise<Article[]> {
  if (API) {
    const cats = await wpFetch<Array<{ id: number }>>(`/wp/v2/categories?slug=${encodeURIComponent(slug)}`);
    if (cats?.length) {
      const posts = await wpFetch<WpPost[]>(
        `/wp/v2/posts?categories=${cats[0].id}&per_page=24&_embed=1`,
      );
      if (posts) return posts.map(mapPost);
    }
  }
  return LOCAL_ARTICLES.filter((a) => a.categories.some((c) => c.slug === slug));
}

export async function searchArticles(query: string): Promise<Article[]> {
  const q = query.trim();
  if (!q) return [];
  const posts = await wpFetch<WpPost[]>(
    `/wp/v2/posts?search=${encodeURIComponent(q)}&per_page=24&_embed=1`,
  );
  if (posts) return posts.map(mapPost);
  const lower = q.toLowerCase();
  return LOCAL_ARTICLES.filter(
    (a) =>
      a.title.toLowerCase().includes(lower) ||
      a.subtitle?.toLowerCase().includes(lower) ||
      a.excerpt.toLowerCase().includes(lower) ||
      a.tags.some((tag) => tag.toLowerCase().includes(lower)) ||
      a.categories.some((c) => c.name.toLowerCase().includes(lower)),
  );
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
  if (!items?.length) return DEMO_LAUNCHES;
  return items.map((item) => ({
    id: item.id,
    slug: item.slug,
    title: stripHtml(item.title.rendered),
    excerpt: stripHtml(item.excerpt.rendered),
    imageUrl: item._embedded?.["wp:featuredmedia"]?.[0]?.source_url,
    date: metaString(item.meta, "can_data_lancamento"),
    type: metaString(item.meta, "can_tipo"),
    platform: metaString(item.meta, "can_plataforma"),
  }));
}

export async function getEpisodes(): Promise<Episode[]> {
  const items = await wpFetch<WpPost[]>(`/wp/v2/episodios?per_page=50&_embed=1`);
  if (!items?.length) return LOCAL_EPISODES;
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
