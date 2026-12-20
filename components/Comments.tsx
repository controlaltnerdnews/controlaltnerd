"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Caixa de comentários no fim de cada matéria (prévia aprovada por Lufe
 * em 2026-12-18): nome + comentário, sem login, anti-spam e moderação —
 * comentário com link ou palavra barrada aguarda aprovação da equipe.
 */

interface PortalComment {
  id: string;
  name: string;
  text: string;
  createdAt: string;
}

function when(iso: string): string {
  const diff = Date.now() - Date.parse(iso);
  const min = Math.floor(diff / 60000);
  if (min < 1) return "agora";
  if (min < 60) return `há ${min} min`;
  const h = Math.floor(min / 60);
  if (h < 24) return `há ${h}h`;
  return new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export default function Comments({ slug }: { slug: string }) {
  const [comments, setComments] = useState<PortalComment[] | null>(null);
  const [enabled, setEnabled] = useState(true);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await fetch(`/api/comentarios?slug=${encodeURIComponent(slug)}`, { cache: "no-store" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "erro");
    setEnabled(data.enabled !== false);
    setComments(Array.isArray(data.comments) ? data.comments : []);
  }, [slug]);

  useEffect(() => {
    try { setName(window.localStorage.getItem("can-comment-name") || ""); } catch { /* sem storage */ }
    load().catch(() => setError("Os comentários não carregaram agora. Atualiza a página em instantes."));
  }, [load]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setError(null); setNotice(null);
    try {
      const res = await fetch("/api/comentarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, name, text, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Não conseguimos enviar agora.");
      try { window.localStorage.setItem("can-comment-name", name.trim()); } catch { /* ok */ }
      setText("");
      if (data.status === "pending") {
        setNotice("Comentário enviado! Ele tem link ou palavra que precisa de aprovação da equipe antes de aparecer.");
      } else {
        setNotice("Comentário publicado. Valeu por participar!");
        await load().catch(() => undefined);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não conseguimos enviar agora.");
    } finally { setBusy(false); }
  }

  if (!enabled) return null;

  return (
    <section aria-label="Comentários" className="mt-12">
      <h2 className="font-display text-3xl uppercase leading-tight">
        Comentários{comments ? ` (${comments.length})` : ""}
      </h2>
      <p className="mt-2 text-zinc-600">
        Seja respeitoso — comentários passam por moderação.
      </p>

      {comments === null && !error && <p className="mt-6 text-zinc-600">Carregando comentários…</p>}
      {comments !== null && comments.length === 0 && (
        <p className="mt-6 rounded-2xl border-2 border-dashed border-zinc-300 p-5 text-zinc-600">
          Ninguém comentou ainda. Seja o primeiro!
        </p>
      )}

      <ul className="mt-2 divide-y divide-zinc-200">
        {(comments ?? []).map((c) => (
          <li key={c.id} className="flex gap-3 py-5">
            <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-brand font-black uppercase">
              {c.name.trim().charAt(0) || "?"}
            </span>
            <div className="min-w-0">
              <p className="font-black">{c.name}</p>
              <p className="mt-1 whitespace-pre-wrap break-words">{c.text}</p>
              <p className="mt-1 text-sm text-zinc-500">{when(c.createdAt)}</p>
            </div>
          </li>
        ))}
      </ul>

      <form onSubmit={submit} className="mt-6 rounded-3xl border-2 border-ink bg-white p-6 shadow-hard sm:p-8">
        <h3 className="font-display text-2xl leading-tight">Deixa seu comentário</h3>
        <label htmlFor="comment-name" className="sr-only">Seu nome</label>
        <input
          id="comment-name" value={name} onChange={(e) => setName(e.target.value)}
          required minLength={2} maxLength={40} placeholder="Seu nome" autoComplete="name"
          className="mt-4 w-full rounded-2xl border-2 border-ink bg-white px-4 py-3 outline-none"
        />
        <label htmlFor="comment-text" className="sr-only">Seu comentário</label>
        <textarea
          id="comment-text" value={text} onChange={(e) => setText(e.target.value)}
          required minLength={2} maxLength={1000} rows={4}
          placeholder="Escreve aí o que achou…"
          className="mt-3 w-full rounded-2xl border-2 border-ink bg-white px-4 py-3 outline-none"
        />
        <input
          type="text" value={website} onChange={(e) => setWebsite(e.target.value)}
          name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
          className="hidden"
        />
        {notice && <p aria-live="polite" className="mt-3 font-bold">{notice}</p>}
        {error && <p aria-live="polite" className="mt-3 font-bold text-red-700">{error}</p>}
        <button
          type="submit" disabled={busy}
          className="mt-4 w-full rounded-2xl bg-ink px-6 py-3 font-black uppercase text-brand disabled:opacity-60"
        >
          {busy ? "Enviando…" : "Enviar comentário"}
        </button>
        <p className="mt-3 text-sm text-zinc-600">
          Anti-spam + moderação: comentário com link ou palavra barrada fica aguardando aprovação da equipe. Nome e comentário ficam públicos na matéria. <a href="/privacidade" className="font-bold underline">Política de privacidade</a>
        </p>
      </form>
    </section>
  );
}
