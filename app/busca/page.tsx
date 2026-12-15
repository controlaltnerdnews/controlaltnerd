import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import { searchArticles } from "@/lib/wordpress";

export const metadata: Metadata = { title: "Busca", description: "Busque notícias no portal CTRL+ALT+NERD." };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const results = q ? await searchArticles(q) : [];
  return (
    <div className="py-8">
      <h1 className="font-display text-4xl uppercase">Busca</h1>
      <form action="/busca" method="get" role="search" className="mt-6 flex max-w-2xl">
        <label htmlFor="busca-pagina" className="sr-only">Termo de busca</label>
        <input id="busca-pagina" name="q" type="search" defaultValue={q} placeholder="Filme, série, game, episódio..." className="w-full rounded-l-full border-2 border-ink px-5 py-3 outline-none" />
        <button type="submit" className="rounded-r-full bg-ink px-6 py-3 font-black uppercase text-brand">Buscar</button>
      </form>
      {q && (
        <p className="mt-6 font-medium" role="status">
          {results.length ? `${results.length} resultado(s) para “${q}”:` : `Nenhum resultado para “${q}”. Tente outro termo.`}
        </p>
      )}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((a) => <ArticleCard key={a.slug} article={a} />)}
      </div>
    </div>
  );
}
