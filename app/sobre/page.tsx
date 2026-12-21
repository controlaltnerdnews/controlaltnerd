import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { INSTAGRAM_URL, SITE_DESCRIPTION, SPOTIFY_SHOW_URL, YOUTUBE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/sobre" },
  title: "Sobre",
  description: SITE_DESCRIPTION,
};

export default function AboutPage() {
  return (
    <div className="py-8">
      <header className="max-w-3xl">
        <p className="text-xs font-black uppercase tracking-widest text-amber-700">Sobre o projeto</p>
        <h1 className="mt-2 font-display text-4xl uppercase leading-tight sm:text-5xl">Cultura pop sem precisar reiniciar</h1>
        <p className="mt-4 text-lg text-zinc-700">
          O Ctrl+Alt+NERD é um portal e podcast brasileiro de cultura pop, comandado por Bruno, Dani e Lufe, com
          notícias de filmes, séries, games, quadrinhos, animes, terror e tecnologia, além de episódio semanal do
          podcast toda sexta às 12h.
        </p>
        <p className="mt-4 text-lg text-zinc-700">
          Nasceu como podcast e agora também é portal: notícias, agenda de lançamentos e conversas sobre cultura pop —
          com a mesma energia de fã para fã, e apuração responsável (rumor é sempre sinalizado como rumor).
        </p>
      </header>

      <figure className="mt-8 overflow-hidden rounded-3xl border-2 border-ink shadow-hard">
        <Image src="/images/equipe.jpg" alt="Equipe do CTRL+ALT+NERD em ilustração" width={1600} height={900} className="aspect-video w-full object-cover" sizes="(max-width: 1280px) 100vw, 1280px" priority />
        <figcaption className="bg-ink px-5 py-3 text-sm text-zinc-300">A equipe do CTRL+ALT+NERD: Bruno, Dani e Lufe.</figcaption>
      </figure>

      <section className="mt-10 grid gap-6 md:grid-cols-3" aria-label="Equipe">
        {[
          { name: "Bruno", instagram: "underbrunoath", role: "Cofundador, apresentador do podcast e editor-chefe de mídias sociais." },
          { name: "Dani", instagram: "hijodenena", role: "Cofundador e participante do podcast." },
          { name: "Lufe", instagram: "lufeleal", role: "Cofundador, participante do podcast e editor-chefe do portal." },
        ].map((person) => (
          <article key={person.name} className="rounded-2xl border-2 border-ink bg-brand p-6 shadow-hard">
            <h2 className="flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-3xl uppercase leading-none">
              {person.name}
              <a
                href={`https://www.instagram.com/${person.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-base font-bold normal-case underline decoration-2 underline-offset-4 hover:opacity-70"
                aria-label={`Instagram de ${person.name}: @${person.instagram}`}
              >
                @{person.instagram}
              </a>
            </h2>
            <p className="mt-2 font-medium">{person.role}</p>
          </article>
        ))}
      </section>

      <section className="mt-10 rounded-3xl bg-smoke p-6 sm:p-10">
        <h2 className="font-display text-3xl uppercase">Ouça e acompanhe</h2>
        <p className="mt-3 max-w-2xl text-zinc-700">
          Os episódios estão no Spotify e as notícias saem aqui no portal. Tem sugestão de pauta ou quer falar com a equipe?
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={SPOTIFY_SHOW_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-6 py-3 font-black uppercase text-brand">Podcast no Spotify</a>
          <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-ink px-6 py-3 font-black uppercase hover:bg-brand">Canal no YouTube</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram do podcast: @controlaltnerdpodcast" className="rounded-full border-2 border-ink px-6 py-3 font-black uppercase hover:bg-brand">Instagram do podcast</a>
          <Link href="/contato" className="rounded-full border-2 border-ink px-6 py-3 font-black uppercase hover:bg-brand">Falar com a equipe</Link>
        </div>
      </section>
    </div>
  );
}
