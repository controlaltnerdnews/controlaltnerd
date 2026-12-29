import type { Metadata } from "next";
import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { DemoBadge } from "@/components/ArticleCard";
import { formatLaunchDate, splitLaunches } from "@/lib/launches";
import type { Launch } from "@/lib/types";
import { getLaunches } from "@/lib/wordpress";

export const metadata: Metadata = {
  alternates: { canonical: "/lancamentos" },
  title: "Agenda de lançamentos",
  description: "Próximos lançamentos de filmes, séries, games, animes e quadrinhos acompanhados pelo CTRL+ALT+NERD.",
};

// Agenda muda pouco; regenerar de hora em hora poupa CPU da Vercel
// (deploy novo continua atualizando na hora).
export const revalidate = 3600;

function LaunchCard({ l }: { l: Launch }) {
  return (
    <article className="overflow-hidden rounded-2xl border-2 border-ink bg-white shadow-hard">
      {l.imageUrl ? (
        <SafeImage src={l.imageUrl} alt={l.title} width={640} height={360} className="aspect-video w-full object-cover" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
      ) : (
        <div className="flex aspect-video items-end bg-[linear-gradient(135deg,#0A0A0A,#3F3F46)] p-5">
          <span className="font-display text-3xl uppercase text-brand">{l.type || "Lançamento"}</span>
        </div>
      )}
      <div className="p-5">
        <div className="flex flex-wrap gap-2 text-xs font-black uppercase">
          {l.type && <span className="inline-flex items-center justify-center rounded bg-brand px-2 py-1 text-center">{l.type}</span>}
          {l.isDemo && <DemoBadge />}
        </div>
        <h3 className="mt-3 text-xl font-black leading-snug">{l.articleSlug ? <Link href={`/noticia/${l.articleSlug}`} className="hover:underline">{l.title}</Link> : l.title}</h3>
        <p className="mt-2 text-sm text-zinc-600">{l.excerpt}</p>
        <dl className="mt-4 space-y-1 text-sm">
          <div className="flex gap-2"><dt className="font-black">Data:</dt><dd>{formatLaunchDate(l)}</dd></div>
          {l.platform && <div className="flex gap-2"><dt className="font-black">Onde:</dt><dd>{l.platform}</dd></div>}
        </dl>
      </div>
    </article>
  );
}

export default async function LaunchesPage() {
  const { upcoming, past } = splitLaunches(await getLaunches());
  return (
    <div className="py-8">
      <header className="rounded-3xl bg-ink p-6 text-white sm:p-10">
        <p className="text-xs font-black uppercase tracking-widest text-brand">Agenda</p>
        <h1 className="mt-2 font-display text-4xl uppercase sm:text-5xl">Lançamentos</h1>
        <p className="mt-3 max-w-2xl font-medium text-zinc-300">Os próximos lançamentos da cultura pop que a equipe está acompanhando, do mais próximo para o mais distante. Quando só há mês ou estação confirmados, a data aparece sem dia inventado.</p>
      </header>

      <section aria-label="Próximos lançamentos" className="mt-10">
        <h2 className="font-display text-3xl uppercase">Próximos lançamentos</h2>
        {upcoming.length ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((l) => <LaunchCard key={l.slug} l={l} />)}
          </div>
        ) : (
          <p className="mt-4 text-zinc-600">Nenhum lançamento futuro na agenda agora.</p>
        )}
      </section>

      {past.length > 0 && (
        <section aria-label="Lançamentos recentes" className="mt-14">
          <h2 className="font-display text-3xl uppercase">Já lançados</h2>
          <p className="mt-2 text-zinc-600">Do mais recente para o mais antigo.</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {past.map((l) => <LaunchCard key={l.slug} l={l} />)}
          </div>
        </section>
      )}
    </div>
  );
}
