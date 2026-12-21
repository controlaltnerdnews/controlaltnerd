import Link from "next/link";
import { CATEGORIES } from "@/lib/site";

function SearchForm({ className, inputId }: { className: string; inputId: string }) {
  return (
    <form action="/busca" method="get" className={className} role="search">
      <label htmlFor={inputId} className="sr-only">Buscar notícias</label>
      <input
        id={inputId}
        name="q"
        type="search"
        placeholder="Buscar notícias..."
        className="min-w-0 flex-1 rounded-l-full border-2 border-brand bg-white px-4 py-2 text-sm text-ink outline-none placeholder:text-zinc-500"
      />
      <button type="submit" className="shrink-0 rounded-r-full bg-brand px-4 py-2 text-sm font-black uppercase text-ink hover:bg-brand-light">
        Buscar
      </button>
    </form>
  );
}

export default function Header() {
  return (
    <header className="bg-ink text-white shadow-lg">
      <div className="relative bg-[#f5b301]">
        <Link href="/" aria-label="CTRL+ALT+NERD — página inicial" className="block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/api/capas/banner-topo?v=20261221noel"
            alt="CTRL+ALT+NERD — Cultura pop sem precisar reiniciar"
            className="block h-auto w-full object-contain"
          />
        </Link>
        <SearchForm inputId="busca-topo" className="absolute bottom-3 left-[80%] hidden w-[420px] max-w-[42vw] -translate-x-1/2 items-center drop-shadow-lg sm:flex" />
      </div>
      <div className="px-4 py-2 sm:hidden">
        <SearchForm inputId="busca-topo-mobile" className="flex w-full items-center" />
      </div>
      <nav aria-label="Categorias" className="sticky top-0 z-40 bg-brand">
        <div className="no-scrollbar mx-auto flex max-w-[1400px] gap-1 overflow-x-auto px-2 py-1 min-[1200px]:justify-between min-[1200px]:overflow-x-visible">
          <Link href="/" className="whitespace-nowrap rounded px-3 py-2 text-sm font-black uppercase text-ink hover:bg-ink hover:text-brand min-[1200px]:px-2 min-[1200px]:text-[13px] xl:px-2.5 xl:text-sm">Início</Link>
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/categoria/${c.slug}`} className="whitespace-nowrap rounded px-3 py-2 text-sm font-black uppercase text-ink hover:bg-ink hover:text-brand min-[1200px]:px-2 min-[1200px]:text-[13px] xl:px-2.5 xl:text-sm">
              {c.name}
            </Link>
          ))}
          <Link href="/loja" className="whitespace-nowrap rounded px-3 py-2 text-sm font-black uppercase text-ink hover:bg-ink hover:text-brand min-[1200px]:px-2 min-[1200px]:text-[13px] xl:px-2.5 xl:text-sm">Loja</Link>
          <Link href="/lancamentos" className="whitespace-nowrap rounded px-3 py-2 text-sm font-black uppercase text-ink hover:bg-ink hover:text-brand min-[1200px]:px-2 min-[1200px]:text-[13px] xl:px-2.5 xl:text-sm">Lançamentos</Link>
        </div>
      </nav>
    </header>
  );
}
