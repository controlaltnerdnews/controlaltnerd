import { LOCAL_EPISODES } from "./demo-data";
import { stripHtml } from "./site";
import type { Episode } from "./types";

/**
 * Lista completa de episódios a partir do RSS público do podcast.
 *
 * O feed é descoberto pelo lookup público da Apple Podcasts (sem chave):
 * https://itunes.apple.com/lookup?id=<APPLE_PODCAST_ID>&entity=podcast
 * retorna `feedUrl`. Pode ser sobrescrito com PODCAST_FEED_URL.
 * Cache/revalidação de 1h via fetch do Next. Se qualquer etapa falhar,
 * volta para o fallback local (episódios conhecidos), sem inventar nada.
 */

const APPLE_PODCAST_ID = process.env.APPLE_PODCAST_ID || "1861554380";
const REVALIDATE = 3600;

function decodeEntities(text: string): string {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .trim();
}

function tag(block: string, name: string): string {
  const match = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i"));
  return match ? decodeEntities(match[1]) : "";
}

function attr(block: string, name: string, attribute: string): string {
  const match = block.match(new RegExp(`<${name}[^>]*\\s${attribute}="([^"]*)"`, "i"));
  return match ? decodeEntities(match[1]) : "";
}

function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

async function discoverFeedUrl(): Promise<string | null> {
  if (process.env.PODCAST_FEED_URL) return process.env.PODCAST_FEED_URL;
  try {
    const res = await fetch(`https://itunes.apple.com/lookup?id=${APPLE_PODCAST_ID}&entity=podcast`, {
      next: { revalidate: REVALIDATE },
      signal: AbortSignal.timeout(8000),
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { results?: Array<{ feedUrl?: string }> };
    return data.results?.[0]?.feedUrl || null;
  } catch {
    return null;
  }
}

export async function getPodcastEpisodes(): Promise<Episode[]> {
  const feedUrl = await discoverFeedUrl();
  if (!feedUrl) return LOCAL_EPISODES;
  try {
    const res = await fetch(feedUrl, {
      next: { revalidate: REVALIDATE },
      signal: AbortSignal.timeout(10000),
      headers: { Accept: "application/rss+xml, application/xml, text/xml" },
    });
    if (!res.ok) return LOCAL_EPISODES;
    const xml = await res.text();
    const channelImage = attr(xml.split(/<item[\s>]/i)[0], "itunes:image", "href");
    const items = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || [];
    const episodes: Episode[] = items
      .map((item, index): Episode | null => {
        const title = stripHtml(tag(item, "title"));
        if (!title) return null;
        const numberMatch = title.match(/^(\d{1,4})\s*[-–—:.]/) || title.match(/ep(?:is[oó]dio)?\.?\s*(\d{1,4})/i);
        const itunesEpisode = tag(item, "itunes:episode");
        const number = numberMatch ? numberMatch[1].padStart(3, "0") : itunesEpisode || undefined;
        const description = stripHtml(tag(item, "itunes:summary") || tag(item, "description") || tag(item, "content:encoded"));
        const pubDate = tag(item, "pubDate");
        const parsedDate = pubDate ? new Date(pubDate) : null;
        return {
          id: tag(item, "guid") || `feed-${index}`,
          slug: slugify(title) || `episodio-${index + 1}`,
          title,
          number,
          description: description.slice(0, 600),
          imageUrl: attr(item, "itunes:image", "href") || channelImage || undefined,
          audioUrl: attr(item, "enclosure", "url") || undefined,
          duration: tag(item, "itunes:duration") || undefined,
          publishedAt: parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate.toISOString() : undefined,
        } satisfies Episode;
      })
      .filter((ep): ep is Episode => Boolean(ep))
      .sort((a, b) => (b.publishedAt || "").localeCompare(a.publishedAt || ""));
    if (!episodes.length) return LOCAL_EPISODES;
    // O feed pode trazer o mesmo episódio duas vezes (ex.: item agendado
    // com data errada e republicado na data certa, como o 075 em
    // 01/12/2026 e 01/01/2027): mantém só o mais recente de cada número.
    const seenNumbers = new Set<string>();
    const dedupedEpisodes = episodes.filter((ep) => {
      if (!ep.number) return true;
      if (seenNumbers.has(ep.number)) return false;
      seenNumbers.add(ep.number);
      return true;
    });
    episodes.length = 0;
    episodes.push(...dedupedEpisodes);
    // Feed/Apple podem atrasar na virada do episódio: completa com os
    // episódios locais conhecidos que ainda não apareceram no RSS,
    // sem duplicar quando o feed atualizar (mesmo número).
    const feedNumbers = new Set(episodes.map((ep) => ep.number).filter(Boolean));
    const missingLocal = LOCAL_EPISODES.filter((ep) => ep.number && !feedNumbers.has(ep.number));
    return [...missingLocal, ...episodes].sort((a, b) =>
      (b.publishedAt || "").localeCompare(a.publishedAt || ""),
    );
  } catch {
    return LOCAL_EPISODES;
  }
}
