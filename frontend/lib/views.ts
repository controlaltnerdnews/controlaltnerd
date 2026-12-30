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

export async function getPopularArticles(articles: Article[], limit = 5): Promise<PopularArticle[]> {
  // Só as 90 mais recentes entram na disputa e com concorrência limitada:
  // buscar views de todas as matérias em paralelo derrubava o build
  // (EMFILE/timeout na home, 2026-12-29).
  const candidates = [...articles]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 90);
  const withViews: PopularArticle[] = [];
  for (let i = 0; i < candidates.length; i += 10) {
    const batch = candidates.slice(i, i + 10);
    withViews.push(
      ...(await Promise.all(
        batch.map(async (article) => ({ article, views: await fetchViews(article.slug) })),
      )),
    );
  }
  const hasRealViews = withViews.some((item) => item.views > 0);
  const sorted = hasRealViews
    ? [...withViews].sort(
        (a, b) => b.views - a.views || b.article.publishedAt.localeCompare(a.article.publishedAt),
      )
    : withViews;
  return sorted.slice(0, limit);
}
