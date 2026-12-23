import type { Category } from "./types";

export const SITE_NAME = "CTRL+ALT+NERD";
export const SITE_SLOGAN = "Cultura pop sem precisar reiniciar";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.controlaltnerd.com.br").replace(/\/$/, "");
export const SITE_DESCRIPTION =
  "O Ctrl+Alt+NERD é um portal e podcast brasileiro de cultura pop, comandado por Bruno, Dani e Lufe, com notícias de filmes, séries, games, quadrinhos, animes, terror e tecnologia, além de episódio semanal do podcast toda sexta às 12h.";
export const INSTAGRAM_URL = "https://www.instagram.com/controlaltnerdpodcast";
export const YOUTUBE_URL = "https://www.youtube.com/@CtrlAltNerdPodcast";
export const STORE_URL = "https://umapenca.com/ctrlaltnerd/";
export const SPOTIFY_SHOW_URL = "https://open.spotify.com/show/7b6c82H9hRwRsrf5YpxS7h";
export const SPOTIFY_EMBED_URL = "https://open.spotify.com/embed/show/7b6c82H9hRwRsrf5YpxS7h?utm_source=generator&theme=0";

export const CATEGORIES: Category[] = [
  { id: "filmes", name: "Filmes", slug: "filmes", description: "Cinema, estreias, trailers e bastidores da tela grande.", cardDescription: "Cinema, estreias e bastidores da tela grande." },
  { id: "series", name: "Séries", slug: "series", description: "Maratonas, temporadas, episódios e tudo do streaming e da TV.", cardDescription: "Maratonas e tudo do streaming e da TV." },
  { id: "games", name: "Games", slug: "games", description: "Lançamentos, reviews e o universo dos jogos.", cardDescription: "Lançamentos, reviews e o universo dos jogos." },
  { id: "quadrinhos", name: "Quadrinhos", slug: "quadrinhos", description: "HQs, mangás, editoras e os heróis das páginas.", cardDescription: "HQs, mangás e os heróis das páginas." },
  { id: "animes", name: "Animes", slug: "animes", description: "Temporadas, filmes e o melhor da animação japonesa.", cardDescription: "Temporadas e o melhor da animação japonesa." },
  { id: "terror", name: "Terror", slug: "terror", description: "O lado sombrio da cultura pop: filmes, séries e livros de horror.", cardDescription: "Filmes, séries e livros de horror." },
  { id: "tecnologia", name: "Tecnologia", slug: "tecnologia", description: "Gadgets, plataformas e tecnologia que muda o entretenimento.", cardDescription: "Gadgets e tecnologia que muda o entretenimento." },
  { id: "podcast", name: "Podcast", slug: "podcast", description: "Episódios e bastidores do podcast CTRL+ALT+NERD.", cardDescription: "Episódios e bastidores do CTRL+ALT+NERD." },
  { id: "criticas", name: "Críticas", slug: "criticas", description: "Críticas e primeiras impressões da equipe: vale a pena assistir, jogar ou ler?", cardDescription: "Vale a pena assistir, jogar ou ler?" },
  { id: "quiz", name: "Quiz", slug: "quiz", description: "Testes nerds para descobrir quem você é na cultura pop. Quiz novo a cada 3 dias!", cardDescription: "Descubra quem você é na cultura pop." },
  { id: "curiosidades", name: "Curiosidades", slug: "curiosidades", description: "Listas, fatos e segredos dos bastidores da cultura pop que você provavelmente não sabia.", cardDescription: "Listas, fatos e segredos que você provavelmente não sabia." },
];

export function categoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function formatDate(iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric" }).format(d);
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

/** Tempo de leitura estimado: ~200 palavras por minuto, mínimo de 1 min. */
export function readingTimeLabel(contentHtml?: string): string {
  const words = stripHtml(contentHtml || "").split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min de leitura`;
}

export function youtubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    let id = "";
    if (u.hostname.includes("youtu.be")) id = u.pathname.slice(1);
    else if (u.pathname.startsWith("/embed/")) id = u.pathname.split("/")[2] || "";
    else id = u.searchParams.get("v") || "";
    return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  } catch {
    return null;
  }
}
