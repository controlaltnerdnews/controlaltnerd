import type { Article } from "./types";

/**
 * "Onde assistir / ouvir" só quando a obra está realmente disponível:
 * - YouTube NÃO entra (trailer citado não é onde assistir ao filme/série).
 * - Spotify só em matéria de Podcast.
 * - Serviço de streaming só se a matéria indica disponibilidade atual
 *   (estreia hoje, entrou no catálogo, disponível, volta, chegou...),
 *   não por mera citação (ex.: filme de cinema, temporada futura).
 * O link abre a busca do título direto no serviço (sem inventar página do título).
 */
const SERVICES = [
  ["Netflix", (q: string) => `https://www.netflix.com/search?q=${q}`],
  ["Disney+", (q: string) => `https://www.disneyplus.com/pt-br/search?q=${q}`],
  ["HBO Max", (q: string) => `https://www.hbomax.com/br/search?q=${q}`],
  ["Prime Video", (q: string) => `https://www.primevideo.com/search/ref=atv_nb_sr?phrase=${q}`],
  ["Globoplay", (q: string) => `https://globoplay.globo.com/busca/?q=${q}`],
  ["Crunchyroll", (q: string) => `https://www.crunchyroll.com/pt-br/search?q=${q}`],
  ["Paramount+", (q: string) => `https://www.paramountplus.com/br/search/?q=${q}`],
  ["Apple TV+", (q: string) => `https://tv.apple.com/br/search?term=${q}`],
  ["Spotify", (q: string) => `https://open.spotify.com/search/${q}`],
] as const;

const SERVICE_NAMES = new Set(SERVICES.map(([name]) => name.toLowerCase()));

/** Sinais de disponibilidade atual na matéria (não lançamento futuro nem citação solta). */
const AVAILABLE_CUES = [
  "disponível",
  "disponivel",
  "já está",
  "ja esta",
  "estreia hoje",
  "estreou",
  "entrou no catálogo",
  "entrou na plataforma",
  "no catálogo",
  "catálogo completo",
  "chegou ao",
  "chegou à",
  "chegou a ",
  "volta à",
  "volta ao",
  "voltou à",
  "voltou ao",
  "para assistir",
  "onde assistir",
  "ao vivo",
  "maratonar",
  "já pode assistir",
  "ja pode assistir",
];

/** Termo da obra: primeira tag que não é o nome de um serviço; senão, o título antes dos dois-pontos. */
function workQuery(article: Article): string {
  const tag = article.tags.find((t) => t.trim() && !SERVICE_NAMES.has(t.trim().toLowerCase()));
  const raw = (tag || article.title.split(":")[0] || article.title).trim();
  return encodeURIComponent(raw);
}

export function watchServices(article: Article) {
  const text = `${article.title} ${article.subtitle || ""} ${article.excerpt} ${article.tags.join(" ")} ${article.contentHtml}`.toLowerCase();
  const isPodcast = article.categories.some((c) => c.slug === "podcast");
  const availableNow = AVAILABLE_CUES.some((cue) => text.includes(cue));
  const query = workQuery(article);
  return SERVICES.filter(([name]) => {
    const mentioned = text.includes(name.toLowerCase()) || (name === "HBO Max" && /\bmax\b/.test(text));
    if (!mentioned) return false;
    if (name === "Spotify") return isPodcast;
    return availableNow;
  }).map(([name, build]) => ({ name, url: build(query) }));
}
