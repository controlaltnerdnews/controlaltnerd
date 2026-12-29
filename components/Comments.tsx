"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Caixa de comentários no fim de cada matéria (prévia aprovada por Lufe
 * em 2026-12-18): nome + comentário, sem login, anti-spam e moderação —
 * comentário com link ou palavra barrada aguarda aprovação da equipe.
 * Respostas (prévia aprovada em 2026-12-24): botão "↩ Responder" em cada
 * comentário; a resposta aparece recuada, com fonte menor e barrinha
 * amarela, embaixo do comentário original. Um nível só: responder a uma
 * resposta entra no mesmo fio.
 */

interface PortalComment {
  id: string;
  name: string;
  text: string;
  createdAt: string;
  parentId?: string | null;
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

function isTeam(name: string): boolean {
  return /^ctrl\+alt\+nerd$/i.test(name.trim());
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
  // Resposta aberta: id do comentário principal do fio + texto da resposta.
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [replyBusy, setReplyBusy] = useState(false);
  const [replyNotice, setReplyNotice] = useState<string | null>(null);
  const [replyError, setReplyError] = useState<string | null>(null);

  const load = useCallback(async (fresh = false) => {
    // Leitura normal usa o cache curto do CDN (poupa a função na Vercel);
    // após postar, `fresh` fura o cache para o comentário aparecer na hora.
    const suffix = fresh ? `&fresh=${Date.now()}` : "";
    const res = await fetch(`/api/comentarios?slug=${encodeURIComponent(slug)}${suffix}`, fresh ? { cache: "no-store" } : undefined);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "erro");
    setEnabled(data.enabled !== false);
    setComments(Array.isArray(data.comments) ? data.comments : []);
  }, [slug]);

  useEffect(() => {
    try { setName(window.localStorage.getItem("can-comment-name") || ""); } catch { /* sem storage */ }
    load().catch(() => setError("Os comentários não carregaram agora. Atualiza a página em instantes."));
  }, [load]);

  async function post(bodyText: string, parentId: string | null) {
    const res = await fetch("/api/comentarios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, name, text: bodyText, website, parentId }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Não conseguimos enviar agora.");
    try { window.localStorage.setItem("can-comment-name", name.trim()); } catch { /* ok */ }
    return data;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setError(null); setNotice(null);
    try {
      const data = await post(text, null);
      setText("");
      if (data.status === "pending") {
        setNotice("Comentário enviado! Ele tem link ou palavra que precisa de aprovação da equipe antes de aparecer.");
      } else {
        setNotice("Comentário publicado. Valeu por participar!");
        await load(true).catch(() => undefined);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não conseguimos enviar agora.");
    } finally { setBusy(false); }
  }

  async function submitReply(e: React.FormEvent, parentId: string) {
    e.preventDefault();
    if (replyBusy) return;
    setReplyBusy(true); setReplyError(null); setReplyNotice(null);
    try {
      const data = await post(replyText, parentId);
      setReplyText("");
      if (data.status === "pending") {
        setReplyNotice("Resposta enviada! Ela tem link ou palavra que precisa de aprovação da equipe antes de aparecer.");
      } else {
        setReplyTo(null);
        await load(true).catch(() => undefined);
      }
    } catch (err) {
      setReplyError(err instanceof Error ? err.message : "Não conseguimos enviar agora.");
    } finally { setReplyBusy(false); }
  }

  if (!enabled) return null;

  const all = comments ?? [];
  const roots = all.filter((c) => !c.parentId);
  const repliesOf = (id: string) => all.filter((c) => c.parentId === id);

  const replyButton = (rootId: string) => (
    <button
      type="button"
      onClick={() => { setReplyTo(replyTo === rootId ? null : rootId); setReplyError(null); setReplyNotice(null); }}
      aria-expanded={replyTo === rootId}
      className="mt-2 rounded-full border-2 border-ink bg-white px-4 py-1 text-sm font-black"
    >
      ↩ Responder
    </button>
  );

  const replyForm = (rootId: string) => replyTo === rootId && (
    <form
      onSubmit={(e) => void submitReply(e, rootId)}
      className="mt-4 rounded-3xl border-2 border-ink bg-white p-5 shadow-hard"
    >
      <h3 className="font-display text-xl leading-tight">Responder comentário</h3>
      <label htmlFor={`reply-name-${rootId}`} className="sr-only">Seu nome</label>
      <input
        id={`reply-name-${rootId}`} value={name} onChange={(e) => setName(e.target.value)}
        required minLength={2} maxLength={40} placeholder="Seu nome" autoComplete="name"
        className="mt-3 w-full rounded-2xl border-2 border-ink bg-white px-4 py-3 outline-none"
      />
      <label htmlFor={`reply-text-${rootId}`} className="sr-only">Sua resposta</label>
      <textarea
        id={`reply-text-${rootId}`} value={replyText} onChange={(e) => setReplyText(e.target.value)}
        required minLength={2} maxLength={1000} rows={3}
        placeholder="Escreve sua resposta…"
        className="mt-3 w-full rounded-2xl border-2 border-ink bg-white px-4 py-3 outline-none"
      />
      {replyNotice && <p aria-live="polite" className="mt-3 font-bold">{replyNotice}</p>}
      {replyError && <p aria-live="polite" className="mt-3 font-bold text-red-700">{replyError}</p>}
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button
          type="submit" disabled={replyBusy}
          className="rounded-full bg-ink px-6 py-2 font-black uppercase text-brand disabled:opacity-60"
        >
          {replyBusy ? "Enviando…" : "Enviar resposta"}
        </button>
        <button
          type="button" onClick={() => setReplyTo(null)}
          className="font-black text-zinc-600"
        >
          Cancelar
        </button>
      </div>
    </form>
  );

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
        {roots.map((c) => (
          <li key={c.id} className="py-5">
            <div className="flex gap-3">
              <span aria-hidden className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink font-black uppercase ${isTeam(c.name) ? "bg-ink text-brand" : "bg-brand"}`}>
                {c.name.trim().charAt(0) || "?"}
              </span>
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2 font-black">
                  {c.name}
                  {isTeam(c.name) && (
                    <span className="inline-flex items-center justify-center rounded-full bg-brand px-2 py-0.5 text-center text-xs font-black uppercase">Equipe</span>
                  )}
                </p>
                <p className="mt-1 whitespace-pre-wrap break-words">{c.text}</p>
                <p className="mt-1 text-sm text-zinc-500">{when(c.createdAt)}</p>
                {replyButton(c.id)}
              </div>
            </div>

            {repliesOf(c.id).length > 0 && (
              <ul className="ml-6 mt-4 space-y-4 border-l-4 border-brand pl-4 sm:ml-10">
                {repliesOf(c.id).map((r) => (
                  <li key={r.id} className="flex gap-3">
                    <span aria-hidden className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink text-sm font-black uppercase ${isTeam(r.name) ? "bg-ink text-brand" : "bg-brand"}`}>
                      {r.name.trim().charAt(0) || "?"}
                    </span>
                    <div className="min-w-0 text-sm">
                      <p className="flex flex-wrap items-center gap-2 font-black">
                        {r.name}
                        {isTeam(r.name) && (
                          <span className="inline-flex items-center justify-center rounded-full bg-brand px-2 py-0.5 text-center text-xs font-black uppercase">Equipe</span>
                        )}
                      </p>
                      <p className="mt-1 whitespace-pre-wrap break-words">{r.text}</p>
                      <p className="mt-1 text-zinc-500">{when(r.createdAt)}</p>
                      {replyButton(c.id)}
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="ml-6 sm:ml-10">{replyForm(c.id)}</div>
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
