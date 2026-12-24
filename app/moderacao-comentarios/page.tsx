"use client";

import { useState } from "react";

/** Moderação de comentários: cole o token (COMMENTS_ADMIN_TOKEN) e aprove/apague. */
interface Item { id: string; slug: string; name: string; text: string; status: string; createdAt: string; parentId?: string | null }

export default function ModeracaoComentarios() {
  const [token, setToken] = useState("");
  const [items, setItems] = useState<Item[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load(t = token) {
    setError(null);
    const res = await fetch("/api/comentarios/moderacao", {
      headers: { "x-admin-token": t }, cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { setError(data.error || "Não foi possível carregar."); return; }
    setItems(data.comments);
  }

  async function act(id: string, action: "approve" | "delete") {
    const res = await fetch("/api/comentarios/moderacao", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-token": token },
      body: JSON.stringify({ id, action }),
    });
    if (res.ok) await load();
    else setError("Ação não concluída. Confere o token.");
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-3xl uppercase">Moderação de comentários</h1>
      <p className="mt-2 text-zinc-600">Cole o token de moderação para ver pendentes e recentes.</p>
      <form
        className="mt-4 flex gap-2"
        onSubmit={(e) => { e.preventDefault(); void load(); }}
      >
        <input
          type="password" value={token} onChange={(e) => setToken(e.target.value)}
          placeholder="Token de moderação" autoComplete="off"
          className="w-full rounded-2xl border-2 border-ink px-4 py-3 outline-none"
        />
        <button className="shrink-0 rounded-2xl bg-ink px-5 py-3 font-black uppercase text-brand">
          Abrir
        </button>
      </form>
      {error && <p className="mt-3 font-bold text-red-700">{error}</p>}
      {items !== null && items.length === 0 && <p className="mt-6">Nenhum comentário ainda.</p>}
      <ul className="mt-6 space-y-4">
        {(items ?? []).map((c) => (
          <li key={c.id} className="rounded-2xl border-2 border-ink p-4">
            <p className="text-sm font-black uppercase">
              {c.status === "pending" ? "⏳ Aguardando aprovação" : "✅ Publicado"}{c.parentId ? " · ↩ Resposta" : ""} · {c.slug}
            </p>
            <p className="mt-1 font-black">{c.name}</p>
            <p className="mt-1 break-words">{c.text}</p>
            <p className="mt-1 text-sm text-zinc-500">{new Date(c.createdAt).toLocaleString("pt-BR")}</p>
            <div className="mt-3 flex gap-2">
              {c.status === "pending" && (
                <button onClick={() => void act(c.id, "approve")}
                  className="rounded-xl bg-brand px-4 py-2 font-black uppercase border-2 border-ink">
                  Aprovar
                </button>
              )}
              <button onClick={() => void act(c.id, "delete")}
                className="rounded-xl bg-ink px-4 py-2 font-black uppercase text-white">
                Apagar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
