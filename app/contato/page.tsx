import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  alternates: { canonical: "/contato" },
  title: "Contato",
  description: "Fale com a equipe do CTRL+ALT+NERD: sugestões de pauta, correções, publicidade e parcerias.",
};

export default function ContactPage() {
  return (
    <div className="grid gap-10 py-8 lg:grid-cols-[1fr_1.4fr]">
      <header>
        <p className="text-xs font-black uppercase tracking-widest text-amber-700">Contato</p>
        <h1 className="mt-2 font-display text-4xl uppercase leading-tight sm:text-5xl">Fale com a equipe</h1>
        <p className="mt-4 text-lg text-zinc-700">
          Sugestão de pauta, correção em matéria, proposta de publicidade ou ideia para o podcast: manda pra gente.
          Lemos tudo e respondemos pelo e-mail que você deixar no formulário.
        </p>
        <div className="mt-6 rounded-2xl bg-brand p-5 font-medium">
          Para publicidade e publieditoriais, escolha o assunto “Publicidade e parcerias” e conte o que você imagina.
        </div>
      </header>
      <section aria-label="Formulário de contato" className="rounded-3xl border-2 border-ink bg-white p-6 shadow-hard sm:p-8">
        <ContactForm />
      </section>
    </div>
  );
}
