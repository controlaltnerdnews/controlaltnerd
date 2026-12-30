import type { Article } from "./types";

/**
 * "Mais populares" com visualizações reais via CounterAPI.com:
 * API pública gratuita, sem cadastro e sem chave
 * (https://counterapi.com/ — limite suave de 100 mil requisições/dia).
 *
 * - Incremento: no navegador, ao abrir a matéria (components/ViewTracker),
 *   uma vez por sessão e ignorando robôs óbvios pelo user-agent.
 * - Leitura: aqui, no servidor, com readOnly=true e cache de 1h.
 * - Se o serviço falhar ou ainda não houver visualizações, a home degrada
 *   para as matérias mais recentes, sem quebrar.
 * Nenhum dado pessoal é enviado: só o slug da matéria.
 */

export const COUNTER_NAMESPACE = process.env.NEXT_PUBLIC_COUNTER_NAMESPACE || "ctrlaltnerd.vercel.app";

export interface PopularArticle {
  article: Article;
  views: number;
}

async function fetchViews(slug: string): Promise<number> {
  try {
    const res = await fetch(
      `https://counterapi.com/api/${encodeURIComponent(COUNTER_NAMESPACE)}/view/${encodeURIComponent(slug)}?readOnly=true`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(3000), headers: { Accept: "application/json" } },
    );
    if (!res.ok) return 0;
    const data = (await res.json()) as { value?: unknown };
    return typeof data.value === "number" && Number.isFinite(data.value) ? data.value : 0;
  } catch {
    return 0;
  }
}

// Cache em memória do processo: home e matérias pedem as mesmas views;
// sem isso cada página gerada repetia dezenas de chamadas ao CounterAPI.
let viewsCache: { at: number; bySlug: Map<string, number> } | null = null;
let viewsInFlight: Promise<Map<string, number>> | null = null;

async function loadViews(slugs: string[]): Promise<Map<string, number>> {
  if (viewsCache && Date.now() - viewsCache.at < 3600_000) return viewsCache.bySlug;
  if (viewsInFlight) return viewsInFlight;
  viewsInFlight = (async () => {
    const bySlug = new Map<string, number>();
    for (let i = 0; i < slugs.length; i += 10) {
      const batch = slugs.slice(i, i + 10);
      const values = await Promise.all(batch.map((slug) => fetchViews(slug)));
      batch.forEach((slug, j) => bySlug.set(slug, values[j]));
    }
    viewsCache = { at: Date.now(), bySlug };
    return bySlug;
  })().finally(() => {
    viewsInFlight = null;
  });
  return viewsInFlight;
}

export async function getPopularArticles(articles: Article[], limit = 5): Promise<PopularArticle[]> {
  // Só as 24 mais recentes entram na disputa, com concorrência limitada e
  // cache compartilhado. NUNCA buscar views durante o build: a geração
  // estática roda esta função em centenas de páginas e as chamadas ao
  // CounterAPI estouravam timeout/EMFILE, derrubando o deploy
  // (2026-12-29, rodadas das 20h). No build, degrada para as mais
  // recentes; em runtime (ISR), as views reais entram.
  const candidates = [...articles]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 24);
  if (process.env.NEXT_PHASE === "phase-production-build") {
    return candidates.slice(0, limit).map((article) => ({ article, views: 0 }));
  }
  const bySlug = await loadViews(candidates.map((a) => a.slug));
  const withViews: PopularArticle[] = candidates.map((article) => ({
    article,
    views: bySlug.get(article.slug) ?? 0,
  }));
  const hasRealViews = withViews.some((item) => item.views > 0);
  const sorted = hasRealViews
    ? [...withViews].sort(
        (a, b) => b.views - a.views || b.article.publishedAt.localeCompare(a.article.publishedAt),
      )
    : withViews;
  return sorted.slice(0, limit);
}
