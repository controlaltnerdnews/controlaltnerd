/**
 * Caixinha de newsletter no fim de cada matéria (aprovada por Lufe em
 * 2026-12-17, sem pop-up). Mesmo formulário Buttondown do site
 * (conta ctrl_alt_nerd), com aviso para confirmar a inscrição no e-mail.
 */
export default function NewsletterBox() {
  return (
    <section
      aria-label="Newsletter"
      className="mt-10 rounded-3xl border-2 border-ink bg-brand p-6 shadow-hard sm:p-8"
    >
      <h2 className="font-display text-2xl leading-tight text-ink sm:text-3xl">
        Curtiu? Recebe isso todo dia
      </h2>
      <p className="mt-2 text-ink">
        As notícias do portal no seu e-mail, todo dia ao meio-dia. Grátis, sem spam.
      </p>
      <form
        action="https://buttondown.com/api/emails/embed-subscribe/ctrl_alt_nerd"
        method="post"
        target="_blank"
        rel="noopener"
        className="mt-4"
      >
        <label htmlFor="newsletter-box-email" className="sr-only">Seu e-mail</label>
        <input
          id="newsletter-box-email"
          name="email"
          type="email"
          required
          placeholder="seu@email.com"
          autoComplete="email"
          className="w-full rounded-2xl border-2 border-ink bg-white px-4 py-3 text-ink outline-none"
        />
        <input type="hidden" name="embed" value="1" />
        <button
          type="submit"
          className="mt-3 w-full rounded-2xl bg-ink px-6 py-3 font-black uppercase text-brand"
        >
          Assinar grátis
        </button>
      </form>
      <p className="mt-4 font-bold text-ink">
        Depois confirma no seu e-mail (olha o spam!) — sem confirmar, a newsletter não chega.
      </p>
      <p className="mt-2 text-sm text-ink">Usamos seu e-mail só para enviar a newsletter (via Buttondown). <a href="/privacidade" className="font-bold underline">Política de privacidade</a></p>
    </section>
  );
}
