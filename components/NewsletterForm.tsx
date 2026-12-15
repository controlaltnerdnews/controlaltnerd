"use client";

import { useRef, useState } from "react";
import { submitToFormSubmit } from "@/lib/formsubmit-client";

type State = { status: "idle" | "sending" | "ok" | "error"; message?: string };

export default function NewsletterForm() {
  const [state, setState] = useState<State>({ status: "idle" });
  const startedAt = useRef(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState({ status: "error", message: "Digite um e-mail válido." });
      return;
    }
    // Honeypot + tempo mínimo: robôs veem sucesso, mas nada é enviado.
    if (String(form.get("website") || "").trim() || Date.now() - startedAt.current < 2000) {
      setState({ status: "ok", message: "Inscrição registrada. Bem-vindo(a)!" });
      return;
    }
    setState({ status: "sending" });
    const result = await submitToFormSubmit(
      { type: "newsletter", email, _replyto: email },
      "Nova inscrição na newsletter — CTRL+ALT+NERD",
    );
    if (result.ok) setState({ status: "ok", message: "Inscrição registrada. Bem-vindo(a) ao CTRL+ALT+NERD!" });
    else setState({ status: "error", message: result.message });
  }

  return (
    <form onSubmit={onSubmit} className="mt-4" noValidate>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">Seu e-mail</label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="Seu melhor e-mail" autoComplete="email" aria-describedby={state.message ? "newsletter-feedback" : undefined}
          className="w-full rounded-full border-2 border-ink px-4 py-3 text-ink outline-none"
        />
        {/* Honeypot anti-spam: campo invisível para humanos */}
        <input name="website" type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button type="submit" disabled={state.status === "sending"} className="whitespace-nowrap rounded-full bg-ink px-6 py-3 font-black uppercase text-brand disabled:opacity-60">
          {state.status === "sending" ? "Enviando..." : "Assinar grátis"}
        </button>
      </div>
      {state.message && (
        <p id="newsletter-feedback" role="status" aria-live="polite" className={`mt-3 text-sm font-bold ${state.status === "ok" ? "text-green-800" : "text-red-700"}`}>
          {state.message}
        </p>
      )}
    </form>
  );
}
