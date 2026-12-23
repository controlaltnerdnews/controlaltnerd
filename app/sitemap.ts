import type { MetadataRoute } from "next";
import { CATEGORIES, SITE_URL } from "@/lib/site";
import { getArticles } from "@/lib/wordpress";
import { AUTHORS } from "@/lib/authors";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles(1000);
  const staticPages = ["", "/podcast", "/lancamentos", "/sobre", "/contato", "/privacidade", "/termos", "/expediente", "/anuncie"].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "daily" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const categoryPages = CATEGORIES.map((c) => ({
    url: `${SITE_URL}/categoria/${c.slug}`,
    changeFrequency: "daily" as const,
    priority: 0.9,
  }));
  const articlePages = articles
    .filter((a) => !a.isDemo)
    .map((a) => ({
      url: `${SITE_URL}/noticia/${a.slug}`,
      lastModified: a.updatedAt || a.publishedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));
  const authorPages = AUTHORS.map((a) => ({ url: `${SITE_URL}/autor/${a.slug}`, changeFrequency: "weekly" as const, priority: 0.6 }));
  return [...staticPages, ...categoryPages, ...authorPages, ...articlePages];
}
