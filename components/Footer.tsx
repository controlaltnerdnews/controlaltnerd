import Link from "next/link";
import { CATEGORIES, SITE_SLOGAN, SPOTIFY_SHOW_URL, YOUTUBE_URL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 bg-ink text-zinc-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div>
          <p className="font-display text-2xl text-brand">CTRL+ALT+NERD</p>
          <p className="mt-2 text-sm">{SITE_SLOGAN}. Filmes, séries, games, quadrinhos, animes, terror, tecnologia e podcast em um só portal.</p>
        </div>
        <nav aria-label="Categorias no rodapé">
          <p className="font-black uppercase text-white">Categorias</p>
          <ul className="mt-3 space-y-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}><Link className="hover:text-brand" href={`/categoria/${c.slug}`}>{c.name}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Institucional">
          <p className="font-black uppercase text-white">O portal</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="hover:text-brand" href="/sobre">Sobre a equipe</Link></li>
            <li><Link className="hover:text-brand" href="/podcast">Podcast</Link></li>
            <li><Link className="hover:text-brand" href="/lancamentos">Agenda de lançamentos</Link></li>
            <li><Link className="hover:text-brand" href="/contato">Contato</Link></li>
            <li><Link className="hover:text-brand" href="/privacidade">Política de privacidade</Link></li>
            <li><Link className="hover:text-brand" href="/termos">Termos de uso</Link></li>
            <li><Link className="hover:text-brand" href="/expediente">Expediente</Link></li>
            <li><Link className="hover:text-brand" href="/anuncie">Anuncie</Link></li>
            <li><Link className="hover:text-brand" href="/favoritos">Favoritos</Link></li>
          </ul>
        </nav>
        <div>
          <p className="font-black uppercase text-white">Ouça o podcast</p>
          <p className="mt-3 text-sm">Episódios novos e o acervo completo no Spotify.</p>
          <a href={SPOTIFY_SHOW_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center justify-center rounded-full text-center bg-brand px-5 py-2 text-sm font-black uppercase text-ink hover:bg-brand-light">
            Abrir no Spotify
          </a>
          <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="mt-3 block text-sm font-bold text-zinc-300 hover:text-brand">
            Canal no YouTube →
          </a>
        </div>
      </div>
      <div className="border-t border-zinc-800 py-4 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} CTRL+ALT+NERD. Todos os direitos reservados.
      </div>
    </footer>
  );
}
