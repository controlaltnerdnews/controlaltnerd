"use client";

import { useState } from "react";

type State = { status: "idle" | "sending" | "ok" | "error"; message?: string };

export default function NewsletterForm() {
  const [state, setState] = useState<State>({ status: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState({ status: "error", message: "Digite um e-mail válido." });
      return;
    }
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website: String(form.get("website") || "") }),
      });
      const data = (await res.json().catch(() => ({}))) as { message?: string };
      if (res.ok) setState({ status: "ok", message: data.message || "Inscrição registrada. Bem-vindo(a)!" });
      else setState({ status: "error", message: data.message || "Não foi possível concluir agora." });
    } catch {
      setState({ status: "error", message: "Falha de conexão. Tente novamente." });
    }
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
          placeholder="Seu melhor e-mail"
          className="w-full rounded-full border-2 border-ink px-4 py-3 text-ink outline-none"
        />
        {/* Honeypot anti-spam: campo invisível para humanos */}
        <input name="website" type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button type="submit" disabled={state.status === "sending"} className="whitespace-nowrap rounded-full bg-ink px-6 py-3 font-black uppercase text-brand disabled:opacity-60">
          {state.status === "sending" ? "Enviando..." : "Assinar grátis"}
        </button>
      </div>
      {state.message && (
        <p role="status" className={`mt-3 text-sm font-bold ${state.status === "ok" ? "text-green-800" : "text-red-700"}`}>
          {state.message}
        </p>
      )}
    </form>
  );
}
