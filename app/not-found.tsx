import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <p className="font-display text-7xl text-brand-dark">404</p>
      <h1 className="mt-4 font-display text-3xl uppercase">Página não encontrada</h1>
      <p className="mx-auto mt-3 max-w-md text-zinc-600">
        Parece que esse episódio saiu do ar. Volte para a home e continue navegando pela cultura pop.
      </p>
      <Link href="/" className="mt-8 inline-flex items-center justify-center rounded-full text-center bg-ink px-8 py-3 font-black uppercase text-brand">
        Voltar para a home
      </Link>
    </div>
  );
}
