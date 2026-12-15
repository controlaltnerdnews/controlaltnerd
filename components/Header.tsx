import Image from "next/image";
import Link from "next/link";
import { CATEGORIES, SITE_SLOGAN } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-ink text-white shadow-lg">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3">
        <Link href="/" className="flex items-center gap-3" aria-label="CTRL+ALT+NERD — página inicial">
          <Image src="/images/logo.jpg" alt="Logo CTRL+ALT+NERD" width={52} height={52} className="rounded-xl" priority />
          <span className="leading-none">
            <span className="block font-display text-xl tracking-tight text-brand sm:text-2xl">CTRL+ALT+NERD</span>
            <span className="mt-1 hidden text-xs text-zinc-300 sm:block">{SITE_SLOGAN}</span>
          </span>
        </Link>
        <form action="/busca" method="get" className="order-3 flex w-full items-center sm:order-none sm:ml-auto sm:w-auto sm:max-w-xs sm:flex-1" role="search">
          <label htmlFor="busca-topo" className="sr-only">Buscar notícias</label>
          <input
            id="busca-topo"
            name="q"
            type="search"
            placeholder="Buscar notícias..."
            className="w-full rounded-l-full border-2 border-brand bg-white px-4 py-2 text-sm text-ink outline-none placeholder:text-zinc-500"
          />
          <button type="submit" className="rounded-r-full bg-brand px-4 py-2 text-sm font-black uppercase text-ink hover:bg-brand-light">
            Buscar
          </button>
        </form>
      </div>
      <nav aria-label="Categorias" className="bg-brand">
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-2 py-1">
          <Link href="/" className="whitespace-nowrap rounded px-3 py-2 text-sm font-black uppercase text-ink hover:bg-ink hover:text-brand">Início</Link>
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/categoria/${c.slug}`} className="whitespace-nowrap rounded px-3 py-2 text-sm font-black uppercase text-ink hover:bg-ink hover:text-brand">
              {c.name}
            </Link>
          ))}
          <Link href="/lancamentos" className="whitespace-nowrap rounded px-3 py-2 text-sm font-black uppercase text-ink hover:bg-ink hover:text-brand">Lançamentos</Link>
        </div>
      </nav>
    </header>
  );
}
