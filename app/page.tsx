import type { Metadata } from "next";
import Link from "next/link";
import AdSlot from "@/components/AdSlot";
import ArticleCard, { CoverArt, DemoBadge } from "@/components/ArticleCard";
import NewsletterForm from "@/components/NewsletterForm";
import PodcastEmbed from "@/components/PodcastEmbed";
import SectionHeading from "@/components/SectionHeading";
import WeeklyPoll from "@/components/WeeklyPoll";
import { CATEGORIES, formatDate, readingTimeLabel } from "@/lib/site";
import { getArticles, getEpisodes, getLaunches } from "@/lib/wordpress";
import { getPopularArticles } from "@/lib/views";
import { formatLaunchDate, splitLaunches } from "@/lib/launches";

// Destaque fixado a pedido de Lufe (2026-12-26): as primeiras impressões
// do Dani sobre a série Harry Potter no hero da home até segunda,
// 2026-12-28 às 12h (America/Sao_Paulo).
// A entrevista com Gabriella Vergani saiu da posição fixa logo abaixo
// do hero a pedido de Lufe em 2026-12-20 e volta à ordem normal.
// O revalidate abaixo garante a regeneração periódica da página.
export const revalidate = 300;

export const metadata: Metadata = { alternates: { canonical: "/" } };

const PINNED_HERO_SLUG = "harry-potter-serie-primeiras-impressoes-dani-video";
const PINNED_HERO_UNTIL = new Date("2026-12-28T12:00:00-03:00").getTime();
// Card fixado a pedido de Lufe (2026-12-28): análise de Pigeons Must Die!
// logo abaixo do destaque da home, até o fim de 30/12/2026 (Brasília).
const PINNED_CARD_SLUG = "pigeons-must-die-analise-nota-7";
const PINNED_CARD_UNTIL = new Date("2026-12-30T23:59:59-03:00").getTime();

export default async function HomePage() {
  const [articles, launches, episodes] = await Promise.all([getArticles(24), getLaunches(), getEpisodes()]);
  // Regra editorial (Lufe, 2026-12-15): Curiosidades (e Quiz) nunca são o
  // destaque da home. O hero e o topo das "Últimas notícias" priorizam as
  // notícias quentes do dia — mais visualizadas primeiro, depois as mais
  // recentes — e as curiosidades vêm depois das notícias do dia, seguindo
  // normalmente nas listagens.
  const evergreenSlugs = new Set(["curiosidades", "quiz"]);
  const isEvergreen = (a: (typeof articles)[number]) =>
    a.categories.some((c) => evergreenSlugs.has(c.slug));
  const byRecency = [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const withViews = await getPopularArticles(articles, articles.length);
  const viewsBySlug = new Map(withViews.map(({ article, views }) => [article.slug, views]));
  // Nem na lateral "Mais populares" curiosidades/quiz ocupam o 1º lugar.
  const popular = [
    ...withViews.filter(({ article }) => !isEvergreen(article)),
    ...withViews.filter(({ article }) => isEvergreen(article)),
  ].slice(0, 5);
  const pinnedHero =
    Date.now() < PINNED_HERO_UNTIL
      ? byRecency.find((a) => a.slug === PINNED_HERO_SLUG && !isEvergreen(a))
      : undefined;
  const hero = pinnedHero ?? byRecency.find((a) => !isEvergreen(a)) ?? byRecency[0];
  const pinnedCard =
    Date.now() <= PINNED_CARD_UNTIL
      ? byRecency.find((a) => a.slug === PINNED_CARD_SLUG && a.slug !== hero?.slug)
      : undefined;
  const rest = byRecency.filter((a) => a.slug !== hero?.slug && a.slug !== pinnedCard?.slug);
  // Com o destaque fixado (matéria de outro dia), "Últimas notícias" segue
  // priorizando as notícias do dia mais recente, não o dia do hero.
  const heroDay = pinnedHero
    ? (rest.find((a) => !isEvergreen(a))?.publishedAt.slice(0, 10) ?? hero?.publishedAt.slice(0, 10))
    : hero?.publishedAt.slice(0, 10);
  const hotToday = rest
    .filter((a) => !isEvergreen(a) && a.publishedAt.slice(0, 10) === heroDay)
    .sort(
      (a, b) =>
        (viewsBySlug.get(b.slug) ?? 0) - (viewsBySlug.get(a.slug) ?? 0) ||
        b.publishedAt.localeCompare(a.publishedAt),
    );
  const evergreenToday = rest.filter(
    (a) => isEvergreen(a) && a.publishedAt.slice(0, 10) === heroDay,
  );
  const older = rest.filter((a) => a.publishedAt.slice(0, 10) !== heroDay);
  const orderedLatest = [...hotToday, ...evergreenToday, ...older];
  const featured = orderedLatest.slice(0, 4);
  const latest = orderedLatest.slice(4, 10);
  // JSON-LD (Organization + WebSite) fica no layout raiz.

  return (
    // Home larga no PC (Lufe, 2026-12-23): sem os espaços laterais do
    // container padrão (max-w-7xl do layout), conteúdo quase ponta a
    // ponta com respiro de 1rem de cada lado; os cards crescem junto.
    // No celular/tablet, largura normal do container.
    <div className="py-6 lg:relative lg:left-1/2 lg:w-[min(1800px,calc(100vw-2rem))] lg:-translate-x-1/2">

      {hero && (
        <section aria-label="Destaques" className="grid items-stretch gap-5 lg:grid-cols-5">
          <article className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-ink bg-ink shadow-hard transition hover:-translate-y-0.5 lg:col-span-3">
            <Link href={`/noticia/${hero.slug}`} className="relative block aspect-video overflow-hidden">
              <CoverArt article={hero} large priority />
              <span className="absolute left-3 top-3 rounded-sm bg-brand px-2 py-1 text-xs font-black uppercase text-ink lg:hidden">{hero.categories[0]?.name}</span>
            </Link>
            <div className="flex flex-1 flex-col bg-ink p-4 text-white lg:p-6 xl:p-8">
              <div className="hidden flex-wrap gap-2 text-xs font-black uppercase lg:flex">
                <span className="rounded-sm bg-brand px-2 py-1 text-ink">{hero.categories[0]?.name}</span>
                {hero.isRumor && <span className="rounded-sm bg-red-600 px-2 py-1 text-white">Rumor</span>}
                {hero.isDemo && <DemoBadge />}
              </div>
              <h1 className="font-display text-3xl leading-tight lg:mt-3 lg:text-4xl xl:text-5xl">
                <Link href={`/noticia/${hero.slug}`} className="hover:underline">{hero.title}</Link>
              </h1>
              <p className="mt-3 text-zinc-300 xl:text-lg">{hero.subtitle || hero.excerpt}</p>
              <p className="mt-auto pt-3 text-sm text-zinc-400">{hero.author} · {formatDate(hero.publishedAt)} · {readingTimeLabel(hero.contentHtml)}</p>
            </div>
          </article>
          <div className="grid h-full gap-6 sm:grid-cols-2 lg:col-span-2 lg:grid-rows-2">
            {featured.map((a) => <ArticleCard key={a.slug} article={a} large />)}
          </div>
        </section>
      )}

      {pinnedCard && (
        <section aria-label="Matéria em destaque" className="group mt-8 grid overflow-hidden rounded-3xl border-2 border-ink bg-white shadow-hard transition hover:-translate-y-0.5 sm:grid-cols-2">
          <Link href={`/noticia/${pinnedCard.slug}`} className="block aspect-video overflow-hidden">
            <CoverArt article={pinnedCard} large />
          </Link>
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <div className="flex flex-wrap gap-2 text-xs font-black uppercase">
              <span className="rounded bg-brand px-2 py-1 text-ink">{pinnedCard.categories[0]?.name}</span>
              <span className="rounded bg-ink px-2 py-1 text-brand">Análise · Nota 7/10</span>
            </div>
            <h2 className="mt-4 font-display text-2xl leading-tight sm:text-4xl">
              <Link href={`/noticia/${pinnedCard.slug}`} className="hover:underline">{pinnedCard.title}</Link>
            </h2>
            <p className="mt-3 text-zinc-600">{pinnedCard.subtitle || pinnedCard.excerpt}</p>
            <p className="mt-5 text-sm text-zinc-500">{pinnedCard.author} · {formatDate(pinnedCard.publishedAt)} · {readingTimeLabel(pinnedCard.contentHtml)}</p>
          </div>
        </section>
      )}

      <WeeklyPoll />

      <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME} />

      <div className="mt-10">
        <section aria-label="Últimas notícias">
          <SectionHeading title="Últimas notícias" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((a) => <ArticleCard key={a.slug} article={a} large />)}
          </div>
        </section>

        <aside className="mt-12 grid gap-8 lg:grid-cols-2">
          <section aria-label="Mais populares" className="rounded-3xl bg-smoke p-5">
            <SectionHeading title="Mais populares" />
            <ol className="space-y-4">
              {popular.map(({ article: a, views }, i) => (
                <li key={a.slug} className="flex gap-3">
                  <span className="font-display text-3xl leading-none text-brand-dark">{i + 1}</span>
                  <div>
                    <Link href={`/noticia/${a.slug}`} className="font-black leading-snug hover:underline">{a.title}</Link>
                    <p className="mt-1 text-xs uppercase text-zinc-500">
                      {a.categories[0]?.name}{a.isDemo ? " · Demonstração" : ""}
                      {views > 0 ? ` · ${views.toLocaleString("pt-BR")} visualizaç${views === 1 ? "ão" : "ões"}` : ""}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-label="Próximos lançamentos" className="rounded-3xl border-2 border-ink p-5">
            <SectionHeading title="Lançamentos" href="/lancamentos" />
            <ul className="space-y-4">
              {splitLaunches(launches).upcoming.slice(0, 4).map((l) => (
                <li key={l.slug} className="border-b border-zinc-200 pb-3 last:border-0">
                  <p className="flex flex-wrap items-center gap-2 font-black leading-snug">
                    {l.articleSlug ? <Link href={`/noticia/${l.articleSlug}`} className="hover:underline">{l.title}</Link> : <span>{l.title}</span>}
                    {l.isDemo && <DemoBadge />}
                  </p>
                  <p className="mt-1 text-xs uppercase text-zinc-500">
                    {[l.type, l.platform, formatLaunchDate(l)].filter(Boolean).join(" · ")}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      <section aria-label="Categorias" className="mt-14">
        <SectionHeading title="Navegue por categoria" />
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/categoria/${c.slug}`}
              className={`group flex min-h-44 flex-col rounded-2xl border-2 border-ink bg-brand p-5 text-ink shadow-hard transition hover:-translate-y-0.5 hover:bg-ink hover:text-brand focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink/30 sm:min-h-52 sm:p-6 ${
                c.slug === "curiosidades" ? "col-span-2" : ""
              }`}
            >
              <span className="mb-3 block h-1 w-7 rounded-full bg-current" aria-hidden="true" />
              <span className="break-words text-lg font-black uppercase leading-none sm:text-[1.65rem]">{c.name}</span>
              <span className="mt-3 block text-sm leading-snug opacity-85 sm:text-base">
                {c.cardDescription ?? c.description}
              </span>
              <span className="mt-auto self-end pt-5 text-2xl leading-none transition-transform group-hover:translate-x-1" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Podcast" className="mt-14 grid gap-8 rounded-3xl bg-ink p-6 text-white sm:p-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-brand">Podcast</p>
          <h2 className="mt-2 font-display text-3xl uppercase sm:text-4xl">Ouça o CTRL+ALT+NERD</h2>
          <p className="mt-3 text-zinc-300">
            Cultura pop em áudio, com Lufe e convidados. Dê o play aqui mesmo ou abra o acervo completo no Spotify.
          </p>
          {episodes[0] && (
            <div className="mt-6 rounded-2xl bg-zinc-900 p-4">
              <p className="text-xs font-black uppercase text-brand">Episódio em destaque</p>
              <p className="mt-1 font-black">{episodes[0].title}</p>
              <p className="mt-1 text-sm text-zinc-400">
                {[episodes[0].participants, episodes[0].publishedAt ? formatDate(episodes[0].publishedAt) : ""].filter(Boolean).join(" · ")}
              </p>
            </div>
          )}
          <Link href="/podcast" className="mt-6 inline-block rounded-full bg-brand px-6 py-3 font-black uppercase text-ink hover:bg-brand-light">
            Ver todos os episódios
          </Link>
        </div>
        <PodcastEmbed />
      </section>

      <section aria-label="Newsletter" className="mt-14 rounded-3xl border-2 border-ink bg-brand p-6 shadow-hard sm:p-10">
        <h2 className="font-display text-3xl uppercase">Receba o melhor da cultura pop</h2>
        <p className="mt-2 max-w-2xl font-medium">
          Assine a newsletter do CTRL+ALT+NERD e receba as principais notícias e episódios sem precisar reiniciar a caixa de entrada.
        </p>
        <div className="max-w-xl"><NewsletterForm /></div>
      </section>
    </div>
  );
}
