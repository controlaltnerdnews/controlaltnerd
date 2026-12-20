"use client";

import { useRef, useState } from "react";
import { submitForm } from "@/lib/formsubmit-client";

type State = { status: "idle" | "sending" | "ok" | "error"; message?: string };

export default function ContactForm() {
  const [state, setState] = useState<State>({ status: "idle" });
  const startedAt = useRef(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") || "").trim(),
      email: String(form.get("email") || "").trim(),
      subject: String(form.get("subject") || "").trim(),
      message: String(form.get("message") || "").trim(),
      website: String(form.get("website") || ""),
    };
    if (payload.name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) || payload.message.length < 10) {
      setState({ status: "error", message: "Preencha nome, um e-mail válido e uma mensagem com pelo menos 10 caracteres." });
      return;
    }
    if (payload.website.trim() || Date.now() - startedAt.current < 2000) {
      setState({ status: "ok", message: "Mensagem enviada. Obrigado!" });
      return;
    }
    setState({ status: "sending" });
    const result = await submitForm(
      {
        type: "contato",
        name: payload.name,
        email: payload.email,
        subject: payload.subject,
        message: payload.message,
        _replyto: payload.email,
      },
      `[Portal] ${payload.subject} — ${payload.name}`,
    );
    if (result.ok) {
      setState({ status: "ok", message: "Mensagem enviada. Obrigado pelo contato!" });
      e.currentTarget.reset();
    } else {
      setState({ status: "error", message: result.message });
    }
  }

  const inputClass = "w-full rounded-xl border-2 border-zinc-300 px-4 py-3 outline-none focus:border-brand-dark";
  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contato-nome" className="mb-1 block text-sm font-black uppercase">Nome</label>
          <input id="contato-nome" name="name" required className={inputClass} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="contato-email" className="mb-1 block text-sm font-black uppercase">E-mail</label>
          <input id="contato-email" name="email" type="email" required className={inputClass} autoComplete="email" />
        </div>
      </div>
      <div>
        <label htmlFor="contato-assunto" className="mb-1 block text-sm font-black uppercase">Assunto</label>
        <select id="contato-assunto" name="subject" className={inputClass} defaultValue="Sugestão de pauta">
          <option>Sugestão de pauta</option>
          <option>Correção em matéria</option>
          <option>Publicidade e parcerias</option>
          <option>Podcast</option>
          <option>Outro</option>
        </select>
      </div>
      <div>
        <label htmlFor="contato-mensagem" className="mb-1 block text-sm font-black uppercase">Mensagem</label>
        <textarea id="contato-mensagem" name="message" required rows={6} className={inputClass} />
      </div>
      <input name="website" type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <p className="text-sm text-zinc-600">Usamos nome, e-mail e mensagem só para responder você. <a href="/privacidade" className="font-bold underline">Política de privacidade</a></p>
      <button type="submit" disabled={state.status === "sending"} className="rounded-full bg-ink px-8 py-3 font-black uppercase text-brand disabled:opacity-60">
        {state.status === "sending" ? "Enviando..." : "Enviar mensagem"}
      </button>
      {state.message && (
        <p role="status" aria-live="polite" className={`text-sm font-bold ${state.status === "ok" ? "text-green-700" : "text-red-700"}`}>{state.message}</p>
      )}
    </form>
  );
}
