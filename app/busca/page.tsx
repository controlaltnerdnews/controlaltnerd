import type { Metadata } from "next";
import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import { CATEGORIES } from "@/lib/site";
import { getSearchSuggestions, searchArticles } from "@/lib/wordpress";

export const metadata: Metadata = { title: "Busca", description: "Busque notícias no portal CTRL+ALT+NERD.", alternates: { canonical: "/busca" }, robots: { index: false, follow: true } };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const query = q.trim().slice(0, 120);
  const [results, suggestions] = await Promise.all([
    query ? searchArticles(query) : Promise.resolve([]),
    getSearchSuggestions(),
  ]);
  return (
    <div className="py-8">
      <h1 className="font-display text-4xl uppercase">Busca</h1>
      <form action="/busca" method="get" role="search" className="mt-6 flex max-w-2xl">
        <label htmlFor="busca-pagina" className="sr-only">Termo de busca</label>
        <input id="busca-pagina" name="q" type="search" defaultValue={query} placeholder="Filme, série, game, episódio..." className="min-w-0 flex-1 rounded-l-full border-2 border-ink px-5 py-3 outline-none focus:border-brand-dark" />
        <button type="submit" className="rounded-r-full bg-ink px-6 py-3 font-black uppercase text-brand">Buscar</button>
      </form>

      <div className="mt-5 flex flex-wrap items-center gap-2" aria-label="Buscas sugeridas">
        <span className="text-sm font-black uppercase text-zinc-500">Em alta:</span>
        {suggestions.map((term) => (
          <Link key={term} href={`/busca?q=${encodeURIComponent(term)}`} className="inline-flex items-center justify-center rounded-full bg-smoke px-3 py-1 text-center text-sm font-bold hover:bg-brand">
            {term}
          </Link>
        ))}
      </div>

      {query && (
        <p className="mt-6 font-medium" role="status" aria-live="polite">
          {results.length
            ? `${results.length} resultado(s) para “${query}”, dos mais relevantes para os menos:`
            : `Nenhum resultado para “${query}”.`}
        </p>
      )}

      {query && !results.length && (
        <div className="mt-6 max-w-2xl rounded-3xl border-2 border-ink bg-smoke p-6">
          <h2 className="font-display text-2xl uppercase">Não achou? Tente assim:</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 font-medium">
            <li>Use menos palavras (ex.: só o nome do filme ou do jogo).</li>
            <li>Confira a grafia — a busca ignora acentos e maiúsculas.</li>
            <li>Ou navegue direto por uma categoria:</li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/categoria/${c.slug}`} className="rounded-full border-2 border-ink px-3 py-1 text-sm font-bold hover:bg-brand">
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((a) => <ArticleCard key={a.slug} article={a} />)}
      </div>
    </div>
  );
}
