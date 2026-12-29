import type { Metadata } from "next";
import SafeImage from "@/components/SafeImage";
import PodcastEmbed from "@/components/PodcastEmbed";
import { SITE_URL, SPOTIFY_SHOW_URL, formatDate } from "@/lib/site";
import { getEpisodes } from "@/lib/wordpress";

export const metadata: Metadata = {
  alternates: { canonical: "/podcast" },
  title: "Podcast",
  description: "Ouça os episódios do podcast CTRL+ALT+NERD no Spotify: cultura pop sem precisar reiniciar.",
  openGraph: { title: "Podcast CTRL+ALT+NERD", description: "Episódios de cultura pop no Spotify." },
};

export default async function PodcastPage() {
  const episodes = await getEpisodes();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    name: "CTRL+ALT+NERD",
    description: "Podcast de cultura pop: filmes, séries, games, quadrinhos, animes e tecnologia.",
    url: `${SITE_URL}/podcast`,
    webFeed: SPOTIFY_SHOW_URL,
    numberOfEpisodes: episodes.length,
    inLanguage: "pt-BR",
  };
  return (
    <div className="py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="grid gap-8 rounded-3xl bg-ink p-6 text-white sm:p-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-brand">Podcast</p>
          <h1 className="mt-2 font-display text-4xl uppercase sm:text-5xl">CTRL+ALT+NERD no Spotify</h1>
          <p className="mt-4 text-zinc-300">
            Conversas sobre filmes, séries, games, quadrinhos, animes, terror e tecnologia — cultura pop sem precisar reiniciar.
            Dê o play no player ou abra o programa completo no Spotify.
          </p>
          <a href={SPOTIFY_SHOW_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center justify-center rounded-full text-center bg-brand px-6 py-3 font-black uppercase text-ink hover:bg-brand-light">
            Abrir no Spotify
          </a>
        </div>
        <PodcastEmbed />
      </header>

      <section aria-label="Episódios" className="mt-12">
        <h2 className="mb-5 border-b-4 border-ink pb-2 font-display text-3xl uppercase">Episódios ({episodes.length})</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {episodes.map((ep) => (
            <article key={ep.slug} className="flex gap-4 rounded-2xl border-2 border-ink bg-white p-5 shadow-hard">
              <SafeImage src={ep.imageUrl || "/images/logo.jpg"} alt={`Capa do episódio ${ep.number || ""}`} width={112} height={112} className="h-20 w-20 shrink-0 rounded-2xl object-cover sm:h-28 sm:w-28" sizes="112px" />
              <div className="min-w-0">
                {ep.number && <p className="text-xs font-black uppercase text-amber-700">Episódio {ep.number}</p>}
                <h3 className="mt-1 font-black leading-snug">{ep.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-zinc-600">{ep.description}</p>
                <p className="mt-2 text-xs text-zinc-500">
                  {[ep.participants, ep.publishedAt ? formatDate(ep.publishedAt) : "", ep.duration ? `Duração: ${ep.duration}` : ""].filter(Boolean).join(" · ")}
                </p>
                <p className="mt-3 flex flex-wrap gap-3 text-sm font-black uppercase">
                  {ep.audioUrl && <a className="text-amber-700 hover:underline" href={ep.audioUrl} target="_blank" rel="noopener noreferrer">Ouvir episódio →</a>}
                  <a className="text-amber-700 hover:underline" href={ep.spotifyUrl || SPOTIFY_SHOW_URL} target="_blank" rel="noopener noreferrer">Spotify →</a>
                  {ep.youtubeUrl && <a className="text-amber-700 hover:underline" href={ep.youtubeUrl} target="_blank" rel="noopener noreferrer">YouTube →</a>}
                </p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-zinc-600">
          A lista é atualizada automaticamente a partir do feed público do podcast. O acervo completo também está no Spotify.
        </p>
      </section>
    </div>
  );
}
