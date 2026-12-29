import SafeImage from "@/components/SafeImage";
import Link from "next/link";
import { formatDate, readingTimeLabel } from "@/lib/site";
import type { Article } from "@/lib/types";

export function CoverArt({ article, large = false, priority = false }: { article: Article; large?: boolean; priority?: boolean }) {
  if (article.imageUrl) {
    return (
      <SafeImage
        src={article.imageUrl}
        alt={article.imageAlt || article.title}
        width={large ? 1200 : 640}
        height={large ? 675 : 360}
        className="h-full w-full object-cover"
        sizes={large ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
        priority={priority}
      />
    );
  }
  const category = article.categories[0]?.name || "Cultura Pop";
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_20%_20%,#FFE45C,transparent_45%),linear-gradient(135deg,#FFD400,#B8860B)] p-5 text-center text-ink" aria-hidden="true">
      <span className="font-display text-sm uppercase tracking-widest">CTRL+ALT+NERD</span>
      <span className={`font-display uppercase leading-none ${large ? "text-6xl" : "text-4xl"}`}>{category}</span>
      <span className="text-xs font-bold uppercase">Cultura pop sem precisar reiniciar</span>
    </div>
  );
}

export function DemoBadge() {
  return <span className="inline-flex items-center justify-center rounded bg-zinc-800 px-2 py-0.5 text-center text-[11px] font-black uppercase text-white">Demonstração</span>;
}

export default function ArticleCard({ article, large = false }: { article: Article; large?: boolean }) {
  // large = home larga no PC: card, fontes e respiros crescem junto,
  // tudo proporcional ao alargamento (Lufe, 2026-12-23).
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-ink bg-white shadow-hard transition hover:-translate-y-0.5">
      <Link href={`/noticia/${article.slug}`} className="block aspect-video overflow-hidden">
        <CoverArt article={article} large={large} />
      </Link>
      <div className={`flex flex-1 flex-col p-4 ${large ? "xl:p-6" : ""}`}>
        <div className={`flex flex-wrap items-center gap-2 text-xs font-black uppercase ${large ? "xl:text-sm" : ""}`}>
          <Link href={`/categoria/${article.categories[0]?.slug}`} className="text-amber-700 hover:underline">
            {article.categories[0]?.name}
          </Link>
          {article.isRumor && <span className="inline-flex items-center justify-center rounded bg-red-600 px-2 py-0.5 text-center text-white">Rumor</span>}
          {article.isDemo && <DemoBadge />}
        </div>
        <h3 className={`mt-2 text-lg font-black leading-snug ${large ? "xl:mt-3 xl:text-2xl" : ""}`}>
          <Link href={`/noticia/${article.slug}`} className="group-hover:underline">{article.title}</Link>
        </h3>
        <p className={`mt-2 line-clamp-3 text-sm text-zinc-600 ${large ? "xl:mt-3 xl:text-base" : ""}`}>{article.subtitle || article.excerpt}</p>
        <p className={`mt-auto pt-4 text-xs text-zinc-500 ${large ? "xl:pt-5 xl:text-sm" : ""}`}>{article.author} · {formatDate(article.publishedAt)} · {readingTimeLabel(article.contentHtml)}</p>
      </div>
    </article>
  );
}
