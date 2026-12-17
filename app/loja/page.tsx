import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Loja — Em breve",
  description: "A loja do CTRL+ALT+NERD está em preparação e volta em breve.",
  robots: { index: false, follow: false },
};

export default function StorePage() {
  return (
    <div className="py-16 text-center">
      <p className="text-sm font-bold uppercase tracking-wide text-zinc-500">Loja CTRL+ALT+NERD</p>
      <h1 className="mt-3 font-display text-5xl uppercase sm:text-6xl">Em breve</h1>
      <p className="mx-auto mt-4 max-w-xl font-medium text-zinc-600">
        Estamos preparando a loja com calma para entregar tudo do jeito certo. Ela volta em breve — enquanto isso,
        continue acompanhando as notícias e o podcast.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-ink px-6 py-3 font-black uppercase text-brand hover:bg-zinc-800"
      >
        Voltar para a home
      </Link>
    </div>
  );
}
