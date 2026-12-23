import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdSlot from "@/components/AdSlot";
import ArticleCard, { CoverArt, DemoBadge } from "@/components/ArticleCard";
import Comments from "@/components/Comments";
import NewsletterBox from "@/components/NewsletterBox";
import PodcastEmbed from "@/components/PodcastEmbed";
import ShareButtons from "@/components/ShareButtons";
import InstagramEmbed from "@/components/InstagramEmbed";
import TweetEmbed from "@/components/TweetEmbed";
import ViewTracker from "@/components/ViewTracker";
import { SITE_NAME, SITE_URL, SPOTIFY_SHOW_URL, formatDate, readingTimeLabel, youtubeEmbedUrl } from "@/lib/site";
import { INSTAGRAM_EMBED_MARKER, TWEET_EMBED_MARKER } from "@/lib/types";
import { getArticleBySlug, getArticles, getRelatedArticles } from "@/lib/wordpress";
import { getPopularArticles } from "@/lib/views";

export async function generateStaticParams() {
  const articles = await getArticles(50);
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Matéria não encontrada" };
  const description = article.subtitle || article.excerpt;
  return {
    alternates: { canonical: `/noticia/${article.slug}` },
    title: article.title,
    description,
    openGraph: {
      type: "article",
      title: article.title,
      description,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author],
      images: article.imageUrl ? [{ url: article.imageUrl, alt: article.imageAlt || article.title }] : [{ url: "/images/logo.jpg" }],
    },
    twitter: { card: "summary_large_image", title: article.title, description },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();
  const [related, allArticles] = await Promise.all([getRelatedArticles(article, 4), getArticles(24)]);
  const others = allArticles.filter((a) => a.slug !== article.slug);
  const popular = (await getPopularArticles(others, 5)).map(({ article: a }) => a);
  const latest = [...others].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 4);
  const accessDate = (() => {
    const d = new Date(article.publishedAt);
    const months = ["jan.", "fev.", "mar.", "abr.", "maio", "jun.", "jul.", "ago.", "set.", "out.", "nov.", "dez."];
    return Number.isNaN(d.getTime()) ? "" : `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  })();
  const embed = youtubeEmbedUrl(article.youtubeUrl);
  // Corpo dividido pelos marcadores de embed (tweet/vídeo entre parágrafos).
  const bodyParts = article.contentHtml.split(
    new RegExp(`(${TWEET_EMBED_MARKER}|${INSTAGRAM_EMBED_MARKER}|<!--can-youtube-embed(?::[A-Za-z0-9_-]+)?-->)`, "g"),
  );
  const hasTweetMarker = bodyParts.includes(TWEET_EMBED_MARKER);
  const hasInstagramMarker = bodyParts.includes(INSTAGRAM_EMBED_MARKER);
  const hasVideoMarker = bodyParts.some((part) => part.startsWith("<!--can-youtube-embed"));
  // Matéria de vídeo da equipe/canal: sem player do podcast (Spotify).
  const showPodcastPlayer =
    article.categories.some((c) => c.slug === "podcast") &&
    article.youtubeAfterParagraph === undefined &&
    !hasVideoMarker;
  const url = `${SITE_URL}/noticia/${article.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.subtitle || article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: { "@type": "Person", name: article.author },
    publisher: { "@type": "Organization", name: SITE_NAME, logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo.jpg` } },
    mainEntityOfPage: url,
    image: article.imageUrl ? [article.imageUrl] : [`${SITE_URL}/images/logo.jpg`],
  };

  return (
    <article className="py-8 lg:relative lg:left-1/2 lg:w-[min(1800px,calc(100vw-2rem))] lg:-translate-x-1/2">
      <ViewTracker slug={article.slug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase">
        {article.categories.map((c) => (
          <Link key={c.slug} href={`/categoria/${c.slug}`} className="rounded bg-brand px-2 py-1 text-ink">{c.name}</Link>
        ))}
        {article.isRumor && <span className="rounded bg-red-600 px-2 py-1 text-white">Rumor — não confirmado</span>}
        {article.isDemo && <DemoBadge />}
      </div>
      <h1 className="mt-4 font-display text-3xl leading-tight sm:text-5xl">{article.title}</h1>
      {article.subtitle && <p className="mt-4 text-xl text-zinc-600">{article.subtitle}</p>}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y-2 border-zinc-200 py-4 text-sm text-zinc-600">
        <p>Por <strong className="text-ink">{article.author}</strong> · {formatDate(article.publishedAt)} · {readingTimeLabel(article.contentHtml)}
          {article.updatedAt && article.updatedAt !== article.publishedAt ? ` · Atualizado em ${formatDate(article.updatedAt)}` : ""}
        </p>
        <ShareButtons title={article.title} url={url} imageUrl={article.imageUrl} category={article.categories[0]?.name} subtitle={article.subtitle} />
      </div>

      <div className="mt-6 grid items-start gap-10 lg:grid-cols-3">
      <div className="min-w-0 lg:col-span-2">
      <figure>
        <div className="aspect-[16/9] overflow-hidden rounded-3xl border-2 border-ink">
          <CoverArt article={article} large />
        </div>
        <figcaption className="mt-2 text-center text-sm text-zinc-600">
          Figura 1 – {article.title}
          {article.imageCredit ? <span className="block text-xs">Fonte: {article.imageCredit}</span> : null}
        </figcaption>
      </figure>


      {showPodcastPlayer && (
        <section aria-label="Ouça o episódio" className="mt-8 rounded-3xl bg-ink p-5 text-white sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-brand">Ouça agora</p>
              <h2 className="mt-1 font-display text-2xl uppercase sm:text-3xl">Player do episódio</h2>
            </div>
            <a href={SPOTIFY_SHOW_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-brand px-5 py-2.5 text-sm font-black uppercase text-ink hover:bg-brand-light">
              Abrir no Spotify
            </a>
          </div>
          <PodcastEmbed />
        </section>
      )}

      {bodyParts.map((part, index) => {
        if (part === TWEET_EMBED_MARKER) {
          return article.tweetUrl ? <TweetEmbed key={index} url={article.tweetUrl} /> : null;
        }
        if (part === INSTAGRAM_EMBED_MARKER) {
          return article.instagramUrl ? <InstagramEmbed key={index} url={article.instagramUrl} /> : null;
        }
        if (part.startsWith("<!--can-youtube-embed")) {
          const inlineId = part.match(/can-youtube-embed:([A-Za-z0-9_-]{11})/)?.[1];
          const src = inlineId ? `https://www.youtube-nocookie.com/embed/${inlineId}` : embed;
          return src ? (
            <div key={index} className="my-8 aspect-video overflow-hidden rounded-3xl border-2 border-ink">
              <iframe title="Vídeo da matéria" src={src} className="h-full w-full" loading="lazy" allowFullScreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" />
            </div>
          ) : null;
        }
        return part.trim() ? (
          <div key={index} className="article-body" dangerouslySetInnerHTML={{ __html: part }} />
        ) : null;
      })}

      {article.tweetUrl && !hasTweetMarker && <TweetEmbed url={article.tweetUrl} />}
      {article.instagramUrl && !hasInstagramMarker && <InstagramEmbed url={article.instagramUrl} />}

      {embed && !hasVideoMarker && (
        <div className="my-8 aspect-video overflow-hidden rounded-3xl border-2 border-ink">
          <iframe title="Vídeo relacionado à matéria" src={embed} className="h-full w-full" loading="lazy" allowFullScreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" />
        </div>
      )}

      <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE} />

      <footer className="space-y-4 border-t-2 border-zinc-200 pt-6">
        {(article.sources?.length || article.source) && (
          <section aria-label="Referências" className="text-left text-sm leading-normal text-zinc-700">
            <h2 className="mb-3 font-display text-lg uppercase text-ink">Referências</h2>
            {article.sources?.length ? (
              <ul className="space-y-2">
                {article.sources.map((source) => (
                  <li key={source.url} className="break-words">
                    <span className="font-bold uppercase">{source.nome}</span>. Disponível em:{" "}
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-bold text-amber-700 underline decoration-2 underline-offset-2 hover:text-ink">{source.url}</a>
                    {accessDate ? `. Acesso em: ${accessDate}.` : "."}
                  </li>
                ))}
              </ul>
            ) : <p>{article.source}</p>}
          </section>
        )}
        {article.tags.length > 0 && (
          <p className="flex flex-wrap gap-2">
            {article.tags.map((t) => <span key={t} className="rounded-full bg-smoke px-3 py-1 text-sm font-bold">#{t}</span>)}
          </p>
        )}
        <ShareButtons title={article.title} url={url} imageUrl={article.imageUrl} category={article.categories[0]?.name} subtitle={article.subtitle} />
      </footer>
      </div>

      <aside className="space-y-8 lg:sticky lg:top-6">
        <section aria-label="Mais lidas" className="rounded-3xl bg-smoke p-5">
          <h2 className="mb-4 border-b-4 border-ink pb-2 font-display text-2xl uppercase">Mais lidas</h2>
          <ol className="space-y-4">
            {popular.map((a, i) => (
              <li key={a.slug} className="flex gap-3">
                <span className="font-display text-3xl leading-none text-brand-dark">{i + 1}</span>
                <div>
                  <Link href={`/noticia/${a.slug}`} className="font-black leading-snug hover:underline">{a.title}</Link>
                  <p className="mt-1 text-xs uppercase text-zinc-500">{a.categories[0]?.name} · {formatDate(a.publishedAt)}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section aria-label="Últimas notícias" className="rounded-3xl border-2 border-ink p-5">
          <h2 className="mb-4 border-b-4 border-ink pb-2 font-display text-2xl uppercase">Últimas notícias</h2>
          <ul className="space-y-4">
            {latest.map((a) => (
              <li key={a.slug}>
                <Link href={`/noticia/${a.slug}`} className="flex gap-3">
                  <span className="block aspect-video w-28 shrink-0 overflow-hidden rounded-xl border border-ink"><CoverArt article={a} /></span>
                  <span>
                    <span className="block text-xs font-black uppercase text-amber-700">{a.categories[0]?.name}</span>
                    <span className="font-black leading-snug hover:underline">{a.title}</span>
                    <span className="mt-1 block text-xs text-zinc-500">{formatDate(a.publishedAt)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <div className="[&>section]:mt-0"><NewsletterBox /></div>
      </aside>
      </div>


      <Comments slug={article.slug} />

      {related.length > 0 && (
        <section aria-label="Matérias relacionadas" className="mt-12">
          <h2 className="mb-5 border-b-4 border-ink pb-2 font-display text-2xl uppercase">Leia também</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((a) => <ArticleCard key={a.slug} article={a} large />)}
          </div>
        </section>
      )}
    </article>
  );
}
