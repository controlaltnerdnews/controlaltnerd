/**
 * Newsletter via Buttondown (conta ctrl_alt_nerd).
 *
 * Usa o form HTML padrão documentado pelo Buttondown
 * (POST https://buttondown.com/api/emails/embed-subscribe/ctrl_alt_nerd,
 * campo `email` + hidden `embed=1`), sem fetch: o CAPTCHA e a página de
 * confirmação do Buttondown precisam seguir a resposta do serviço.
 * A confirmação abre em nova aba para a pessoa não sair do portal;
 * o Buttondown pode ainda enviar um e-mail de confirmação (double opt-in).
 */
export default function NewsletterForm() {
  return (
    <form
      action="https://buttondown.com/api/emails/embed-subscribe/ctrl_alt_nerd"
      method="post"
      target="_blank"
      rel="noopener"
      className="mt-4"
    >
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">Seu e-mail</label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="Seu melhor e-mail"
          autoComplete="email"
          aria-describedby="newsletter-feedback"
          className="w-full rounded-full border-2 border-ink px-4 py-3 text-ink outline-none"
        />
        <input type="hidden" name="embed" value="1" />
        <button
          type="submit"
          className="whitespace-nowrap rounded-full bg-ink px-6 py-3 font-black uppercase text-brand"
        >
          Assinar grátis
        </button>
      </div>
      <p id="newsletter-feedback" className="mt-3 text-sm font-bold text-ink/80">
        A confirmação abre em uma nova aba e pode chegar um e-mail para você confirmar a inscrição.
      </p>
      <p className="mt-2 text-sm text-ink/80">Usamos seu e-mail só para enviar a newsletter (via Buttondown). <a href="/privacidade" className="font-bold underline">Política de privacidade</a></p>
    </form>
  );
}
