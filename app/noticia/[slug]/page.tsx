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
import { FavoriteButton } from "@/components/LibraryButtons";
import { authorSlugForName } from "@/lib/authors";
import { jpegCoverUrl } from "@/lib/cover-url";
import { SITE_URL, SPOTIFY_SHOW_URL, formatDate, readingTimeLabel, youtubeEmbedUrl } from "@/lib/site";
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
      url: `/noticia/${article.slug}`,
      title: article.title,
      description,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author],
      images: article.imageUrl ? [{ url: jpegCoverUrl(article.imageUrl) ?? article.imageUrl, alt: article.imageAlt || article.title }] : [{ url: "/images/logo.jpg" }],
    },
    twitter: { card: "summary_large_image", title: article.title, description, images: article.imageUrl ? [article.imageUrl.startsWith("http") ? article.imageUrl : `${SITE_URL}${jpegCoverUrl(article.imageUrl)}`] : [`${SITE_URL}/images/logo.jpg`] },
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
  const embed = youtubeEmbedUrl(article.youtubeUrl);
  // Regra de Lufe (esclarecida em 2026-12-29): a capa PODE aparecer
  // dentro da matéria; o proibido é duplicar — a imagem inline do corpo
  // tem que ser diferente da capa. Se a inline for a mesma da capa, sai.
  // Exceção anterior (2026-12-26): Crítica com vídeo não repete a capa
  // dentro — dentro fica só o vídeo.
  const coverPath = article.imageUrl?.split("?")[0];
  const contentHtml = coverPath
    ? article.contentHtml
        .replace(/<figure class="article-inline-image">[\s\S]*?<\/figure>/g, (figure) => {
          const src = figure.match(/<img[^>]+src="([^"]+)"/)?.[1]?.split("?")[0];
          return src === coverPath ? "" : figure;
        })
        .replace(/<img[^>]+src="([^"]+)"[^>]*>/g, (img, src: string) =>
          src.split("?")[0] === coverPath ? "" : img,
        )
    : article.contentHtml;
  // Corpo dividido pelos marcadores de embed (tweet/vídeo entre parágrafos).
  const bodyParts = contentHtml.split(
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
  const absoluteImage = article.imageUrl ? (article.imageUrl.startsWith("http") ? article.imageUrl : `${SITE_URL}${jpegCoverUrl(article.imageUrl)}`) : `${SITE_URL}/images/logo.jpg`;
  const youtubeId = article.youtubeUrl?.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/)?.[1];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsArticle", headline: article.title, description: article.subtitle || article.excerpt,
        datePublished: article.publishedAt, dateModified: article.updatedAt || article.publishedAt,
        author: article.author.startsWith("Equipe") ? { "@type": "Organization", name: article.author, url: `${SITE_URL}/autor/equipe` } : { "@type": "Person", name: article.author, url: `${SITE_URL}/autor/${authorSlugForName(article.author)}` },
        publisher: { "@id": `${SITE_URL}/#organization` }, mainEntityOfPage: url, image: [absoluteImage],
        articleSection: article.categories.map((c) => c.name), keywords: article.tags.join(", "),
      },
      {
        "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
          ...(article.categories[0] ? [{ "@type": "ListItem", position: 2, name: article.categories[0].name, item: `${SITE_URL}/categoria/${article.categories[0].slug}` }] : []),
          { "@type": "ListItem", position: article.categories[0] ? 3 : 2, name: article.title, item: url },
        ],
      },
      ...(youtubeId ? [{ "@type": "VideoObject", name: article.title, description: article.subtitle || article.excerpt, thumbnailUrl: [`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`], uploadDate: article.publishedAt, embedUrl: `https://www.youtube-nocookie.com/embed/${youtubeId}`, contentUrl: article.youtubeUrl }] : []),
    ],
  };

  return (
    <article className="py-8 lg:relative lg:left-1/2 lg:w-[min(1800px,calc(100vw-2rem))] lg:-translate-x-1/2">
      <ViewTracker slug={article.slug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase">
        {article.categories.map((c) => (
          <Link key={c.slug} href={`/categoria/${c.slug}`} className="inline-flex items-center justify-center rounded bg-brand px-2 py-1 text-center text-ink">{c.name}</Link>
        ))}
        {article.isRumor && <span className="inline-flex items-center justify-center rounded bg-red-600 px-2 py-1 text-center text-white">Rumor — não confirmado</span>}
        {article.isDemo && <DemoBadge />}
      </div>
      <h1 className="mt-4 font-display text-3xl leading-tight sm:text-5xl">{article.title}</h1>
      {article.subtitle && <p className="mt-4 text-xl text-zinc-600">{article.subtitle}</p>}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y-2 border-zinc-200 py-4 text-sm text-zinc-600">
        <p>Por <Link href={`/autor/${authorSlugForName(article.author)}`} className="font-black text-ink hover:underline">{article.author}</Link> · {formatDate(article.publishedAt)} · {readingTimeLabel(article.contentHtml)}
          {article.updatedAt && article.updatedAt !== article.publishedAt ? ` · Atualizado em ${formatDate(article.updatedAt)}` : ""}
        </p>
        <div className="flex flex-wrap items-center gap-3"><FavoriteButton slug={article.slug} title={article.title} /><ShareButtons title={article.title} url={url} imageUrl={article.imageUrl} category={article.categories[0]?.name} subtitle={article.subtitle} /></div>
      </div>

      <div className="mt-6 grid items-start gap-10 lg:grid-cols-3">
      <div className="min-w-0 lg:col-span-2">
      {/* Capa dentro da matéria (Lufe, esclarecido em 2026-12-29): pode
          aparecer; inline do corpo é que tem que ser diferente dela.
          Crítica com vídeo segue sem capa dentro (2026-12-26). */}
      {!(article.categories.some((c) => c.slug === "criticas") && (embed || hasVideoMarker)) && (
        <figure className="mb-8">
          <div className="aspect-video overflow-hidden rounded-3xl border-2 border-ink">
            <CoverArt article={article} large />
          </div>
          {article.imageCredit && (
            <figcaption className="mt-2 text-center text-xs text-zinc-500">{article.imageCredit}</figcaption>
          )}
        </figure>
      )}
      {showPodcastPlayer && (
        <section aria-label="Ouça o episódio" className="mb-8 rounded-3xl bg-ink p-5 text-white sm:p-8">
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
          <section aria-label="Fontes" className="text-sm text-zinc-700">
            <h2 className="mb-2 font-display text-lg uppercase text-ink">Fontes</h2>
            {article.sources?.length ? (
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {article.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-bold text-amber-700 underline decoration-2 underline-offset-2 hover:text-ink">{source.nome}</a>
                  </li>
                ))}
              </ul>
            ) : <p>{article.source}</p>}
          </section>
        )}
        {article.tags.length > 0 && (
          <p className="flex flex-wrap gap-2">
            {article.tags.map((t) => <Link key={t} href={`/busca?q=${encodeURIComponent(t)}`} className="inline-flex items-center justify-center rounded-full bg-smoke px-3 py-1 text-center text-sm font-bold hover:bg-brand">#{t}</Link>)}
          </p>
        )}
        <ShareButtons title={article.title} url={url} imageUrl={article.imageUrl} category={article.categories[0]?.name} subtitle={article.subtitle} />
      </footer>

      {/* Comentários logo abaixo da matéria, antes da lateral (Mais lidas) — Lufe, 2026-12-24. */}
      <Comments slug={article.slug} />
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
