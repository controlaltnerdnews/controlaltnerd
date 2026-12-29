import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import PodcastEmbed from "@/components/PodcastEmbed";
import Quiz from "@/components/Quiz";
import { FollowCategoryButton } from "@/components/LibraryButtons";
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
    alternates: { canonical: `/categoria/${category.slug}` },
    title: category.name,
    description: category.description,
    openGraph: { title: `${category.name} | CTRL+ALT+NERD`, description: category.description, url: `/categoria/${category.slug}` }, twitter: { card: "summary", title: category.name, description: category.description },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) notFound();
  const articles = await getArticlesByCategory(slug);
  return (
    // Categoria larga no PC igual à home (Lufe, 2026-12-23): sem espaços
    // laterais, quase ponta a ponta; cards crescem proporcionalmente.
    <div className="py-8 lg:relative lg:left-1/2 lg:w-[min(1800px,calc(100vw-2rem))] lg:-translate-x-1/2">
      <header className="rounded-3xl bg-ink p-8 text-white sm:p-10">
        <p className="text-xs font-black uppercase tracking-widest text-brand">Categoria</p>
        <h1 className="mt-3 font-display text-4xl uppercase leading-tight sm:text-5xl">{category.name}</h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-300">{category.description}</p><FollowCategoryButton slug={category.slug} name={category.name} />
        {slug === "podcast" && (
          <a href={SPOTIFY_SHOW_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center justify-center rounded-full text-center bg-brand px-6 py-3 font-black uppercase text-ink hover:bg-brand-light">
            Abrir no Spotify
          </a>
        )}
      </header>
      {slug === "podcast" && (
        <div className="mt-8">
          <PodcastEmbed />
        </div>
      )}
      {slug === "quiz" && <Quiz />}
      {slug === "quiz" ? null : articles.length ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => <ArticleCard key={a.slug} article={a} large />)}
        </div>
      ) : (
        <p className="mt-8 rounded-2xl bg-smoke p-6 font-medium">
          Ainda não há matérias publicadas nesta categoria. Assim que a equipe publicar no painel, elas aparecem aqui.
        </p>
      )}
    </div>
  );
}
