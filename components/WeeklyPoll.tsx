"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Enquete da semana com votos compartilhados de verdade via Abacus
 * (https://abacus.jasoncameron.dev): API pública e gratuita de contadores,
 * sem cadastro, sem chave e com CORS aberto.
 *
 * - Votar: GET /hit/<namespace>/<chave da opção> incrementa e devolve o total.
 * - Resultado: GET /get/<namespace>/<chave> lê sem incrementar
 *   (404 = chave ainda sem nenhum voto, ou seja, zero).
 * - Um voto por navegador: a escolha fica no localStorage. Isso evita voto
 *   repetido acidental, mas não é uma trava antifraude (limpar o navegador
 *   permite votar de novo) — é uma enquete de portal, não uma eleição.
 * - Se o serviço falhar, mostramos o erro e não inventamos número nenhum.
 * Nenhum dado pessoal é enviado: só a chave da opção escolhida.
 */

// Enquete anterior (Vingadores x Duna) encerrada: os dois já estrearam
// em 16-17/12/2026. Nova enquete só com estreias futuras (20/12/2026).
const POLL_ID = "enquete-20261220";
const NAMESPACE = "ctrlaltnerd.vercel.app";
const STORAGE_KEY = `can-${POLL_ID}`;

const OPTIONS = [
  { id: "harry-potter", label: "Série de Harry Potter (25/12)" },
  { id: "emily-paris", label: "Emily em Paris: temporada final (24/12)" },
] as const;

type OptionId = (typeof OPTIONS)[number]["id"];
type Counts = Record<OptionId, number>;

async function fetchCount(action: "get" | "hit", optionId: OptionId): Promise<number> {
  const res = await fetch(
    `https://abacus.jasoncameron.dev/${action}/${encodeURIComponent(NAMESPACE)}/${POLL_ID}-${optionId}`,
    { headers: { Accept: "application/json" }, cache: "no-store" },
  );
  if (action === "get" && res.status === 404) return 0;
  if (!res.ok) throw new Error(`contador respondeu ${res.status}`);
  const data = (await res.json()) as { value?: unknown };
  if (typeof data.value !== "number" || !Number.isFinite(data.value)) {
    throw new Error("contador respondeu sem número válido");
  }
  return data.value;
}

export default function WeeklyPoll() {
  const [selected, setSelected] = useState<OptionId | null>(null);
  const [votedFor, setVotedFor] = useState<OptionId | null>(null);
  const [counts, setCounts] = useState<Counts | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadCounts = useCallback(async () => {
    const entries = await Promise.all(
      OPTIONS.map(async (o) => [o.id, await fetchCount("get", o.id)] as const),
    );
    setCounts(Object.fromEntries(entries) as Counts);
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (OPTIONS.some((o) => o.id === saved)) {
        setVotedFor(saved as OptionId);
        loadCounts().catch(() =>
          setError("Seu voto já está registrado, mas o resultado não carregou agora. Tente de novo em instantes."),
        );
      }
    } catch {
      // Sem localStorage (modo privado etc.) a enquete continua utilizável.
    }
  }, [loadCounts]);

  async function vote() {
    if (!selected || busy || votedFor) return;
    setBusy(true);
    setError(null);
    try {
      const mine = await fetchCount("hit", selected);
      try {
        window.localStorage.setItem(STORAGE_KEY, selected);
      } catch {
        // Voto contado mesmo sem conseguir salvar neste navegador.
      }
      setVotedFor(selected);
      try {
        const entries = await Promise.all(
          OPTIONS.map(async (o) => [o.id, o.id === selected ? mine : await fetchCount("get", o.id)] as const),
        );
        setCounts(Object.fromEntries(entries) as Counts);
      } catch {
        setError("Voto registrado! O resultado completo não carregou agora — atualize a página em instantes.");
      }
    } catch {
      setError("Não conseguimos registrar seu voto agora. Confira a conexão e tente de novo.");
    } finally {
      setBusy(false);
    }
  }

  const total = counts ? OPTIONS.reduce((sum, o) => sum + (counts[o.id] ?? 0), 0) : 0;

  return (
    <section
      aria-label="Enquete da semana"
      className="mt-10 rounded-3xl border-2 border-ink bg-ink p-6 text-white shadow-hard sm:p-10"
    >
      <p className="text-xs font-black uppercase tracking-widest text-brand">Enquete da semana</p>
      <h2 className="mt-2 font-display text-3xl uppercase leading-tight sm:text-4xl">
        Qual estreia você mais espera?
      </h2>

      {votedFor ? (
        <div aria-live="polite">
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {OPTIONS.map((option) => {
              const value = counts?.[option.id];
              const percent = counts && total > 0 ? Math.round(((value ?? 0) / total) * 100) : null;
              return (
                <div key={option.id} className="rounded-2xl border-2 border-ink bg-brand p-5 text-ink">
                  <p className="font-black leading-snug">
                    {option.label}
                    {votedFor === option.id && (
                      <span className="ml-2 inline-flex items-center justify-center rounded bg-ink px-2 py-0.5 text-center text-xs font-black uppercase text-brand">
                        Seu voto
                      </span>
                    )}
                  </p>
                  {percent !== null && value !== undefined ? (
                    <>
                      <p className="mt-3 font-display text-4xl">{percent}%</p>
                      <div
                        className="mt-2 h-3 overflow-hidden rounded-full bg-ink/20"
                        role="img"
                        aria-label={`${option.label}: ${percent}% dos votos`}
                      >
                        <div className="h-full rounded-full bg-ink" style={{ width: `${percent}%` }} />
                      </div>
                      <p className="mt-2 text-sm font-medium">
                        {value.toLocaleString("pt-BR")} voto{value === 1 ? "" : "s"}
                      </p>
                    </>
                  ) : (
                    <p className="mt-3 font-medium">Resultado carregando…</p>
                  )}
                </div>
              );
            })}
          </div>
          {counts && (
            <p className="mt-4 text-sm text-zinc-300">
              {total.toLocaleString("pt-BR")} voto{total === 1 ? "" : "s"} até agora. O resultado a gente comenta
              no episódio de sexta do podcast!
            </p>
          )}
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void vote();
          }}
        >
          <fieldset className="mt-6">
            <legend className="sr-only">Qual estreia você mais espera?</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              {OPTIONS.map((option) => (
                <label
                  key={option.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-ink bg-brand p-5 font-black leading-snug text-ink transition hover:-translate-y-0.5 ${
                    selected === option.id ? "outline outline-4 outline-white" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name={POLL_ID}
                    value={option.id}
                    checked={selected === option.id}
                    onChange={() => setSelected(option.id)}
                    className="h-5 w-5 shrink-0 accent-black"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>
          <button
            type="submit"
            disabled={!selected || busy}
            className="mt-5 w-full rounded-full bg-white px-6 py-4 font-black uppercase text-ink transition enabled:hover:bg-brand disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-12"
          >
            {busy ? "Registrando…" : "Votar"}
          </button>
          <p className="mt-4 text-sm text-zinc-300">
            Depois de votar, você vê as porcentagens. O resultado a gente comenta no episódio de sexta do podcast!
          </p>
        </form>
      )}

      {error && (
        <p role="alert" className="mt-4 rounded-2xl bg-red-600 px-4 py-3 font-medium text-white">
          {error}
        </p>
      )}
    </section>
  );
}
