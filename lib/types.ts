/** Marcador interno no contentHtml onde o embed do X deve ser renderizado. */
export const TWEET_EMBED_MARKER = "<!--can-tweet-embed-->";
export const INSTAGRAM_EMBED_MARKER = "<!--can-instagram-embed-->";
/** Marcador interno no contentHtml onde o vídeo do YouTube deve ser renderizado. */
export const YOUTUBE_EMBED_MARKER = "<!--can-youtube-embed-->";

export interface Category {
  id: number | string;
  name: string;
  slug: string;
  description?: string;
  /** Texto curto usado somente nos cards de categoria da home. */
  cardDescription?: string;
  count?: number;
}

export interface ArticleSource {
  nome: string;
  url: string;
}

export interface Article {
  id: number | string;
  slug: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  contentHtml: string;
  imageUrl?: string;
  imageAlt?: string;
  imageCredit?: string;
  author: string;
  categories: Category[];
  tags: string[];
  publishedAt: string;
  updatedAt?: string;
  source?: string;
  sources?: ArticleSource[];
  isRumor?: boolean;
  youtubeUrl?: string;
  /**
   * Índice do parágrafo (começando em 0) após o qual o vídeo do YouTube
   * entra incorporado no corpo da matéria, com o texto continuando depois
   * e sem repetir o player no fim. Nessa matéria o player do podcast
   * (Spotify) some. Para matérias de vídeo da equipe/canal; episódios
   * não usam e mantêm o Spotify.
   */
  youtubeAfterParagraph?: number;
  /** URL pública de post do X/Twitter citado na matéria (embed oficial). */
  tweetUrl?: string;
  /**
   * Índice do parágrafo (começando em 0) após o qual o embed do X entra,
   * logo abaixo do "fulano disse no X:" e com a matéria continuando depois.
   * Sem este campo, o embed fica no fim do corpo.
   */
  tweetAfterParagraph?: number;
  /** URL pública de post/reels do Instagram citado na matéria (embed oficial). */
  instagramUrl?: string;
  instagramAfterParagraph?: number;
  relatedSlugs?: string[];
  isDemo?: boolean;
}

export interface Launch {
  id: number | string;
  slug: string;
  title: string;
  excerpt: string;
  imageUrl?: string;
  date?: string;
  /** Precisão real da data: dia, mês, estação, ano ou desconhecida. */
  datePrecision?: "day" | "month" | "season" | "year" | "unknown";
  /** Rótulo exibido para datas imprecisas (ex.: "Verão japonês de 2027"). */
  dateLabel?: string;
  type?: string;
  platform?: string;
  category?: string;
  isDemo?: boolean;
  articleSlug?: string;
}

export interface Episode {
  id: number | string;
  slug: string;
  title: string;
  number?: string;
  description: string;
  imageUrl?: string;
  participants?: string;
  spotifyUrl?: string;
  youtubeUrl?: string;
  audioUrl?: string;
  duration?: string;
  publishedAt?: string;
  isDemo?: boolean;
}
