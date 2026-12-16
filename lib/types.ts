export interface Category {
  id: number | string;
  name: string;
  slug: string;
  description?: string;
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
  /** URL pública de post do X/Twitter citado na matéria (embed oficial). */
  tweetUrl?: string;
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
