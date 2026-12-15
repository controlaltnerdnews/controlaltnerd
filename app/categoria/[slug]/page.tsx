import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import CategoryHeader from "@/components/CategoryHeader";
import PodcastEmbed from "@/components/PodcastEmbed";
import { CATEGORIES, SPOTIFY_SHOW_URL, categoryBySlug } from "@/lib/site";
import { getArticlesByCategory } from "@/lib/wordpress";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) return { title: "Categoria não encontrada" };
  return {
    title: category.name,
    description: category.description,
    openGraph: { title: `${category.name} | CTRL+ALT+NERD`, description: category.description },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) notFound();
  const articles = await getArticlesByCategory(slug);
  return (
    <div className="py-8">
      <CategoryHeader slug={slug} name={category.name} description={category.description ?? ""}>
        {slug === "podcast" && (
          <a href={SPOTIFY_SHOW_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block rounded-full bg-brand px-6 py-3 font-black uppercase text-ink hover:bg-brand-light">
            Abrir no Spotify
          </a>
        )}
      </CategoryHeader>
      {slug === "podcast" && (
        <div className="mt-8">
          <PodcastEmbed />
        </div>
      )}
      {articles.length ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      ) : (
        <p className="mt-8 rounded-2xl bg-smoke p-6 font-medium">
          Ainda não há matérias publicadas nesta categoria. Assim que a equipe publicar no painel, elas aparecem aqui.
        </p>
      )}
    </div>
  );
}
