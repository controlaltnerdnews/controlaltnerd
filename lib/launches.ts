import type { Launch } from "./types";

/**
 * Fonte comum da agenda: home e /lancamentos usam as mesmas regras de
 * deduplicação, ordenação e precisão de data (2026-12-20).
 * datePrecision: "day" (dia confirmado), "month", "season", "year" ou
 * "unknown". Para month/season/year, `date` é só uma referência interna
 * de ordenação — a exibição usa dateLabel, nunca o 1º dia do mês.
 */

function normalizeKey(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Remove duplicidades: mesmo título+plataforma+data, ou mesmo slug/artigo. */
export function dedupeLaunches(launches: Launch[]): Launch[] {
  const seen = new Set<string>();
  const out: Launch[] = [];
  for (const l of launches) {
    const keys = [
      `slug:${l.slug}`,
      l.articleSlug ? `article:${l.articleSlug}` : "",
      `title:${normalizeKey(l.title)}|${normalizeKey(l.platform || "")}|${(l.date || "").slice(0, 10)}`,
    ].filter(Boolean);
    if (keys.some((k) => seen.has(k))) continue;
    keys.forEach((k) => seen.add(k));
    out.push(l);
  }
  return out;
}

function time(l: Launch): number {
  const t = l.date ? Date.parse(l.date) : NaN;
  return Number.isNaN(t) ? Number.POSITIVE_INFINITY : t;
}

/** Próximos (data mais próxima primeiro; sem data no fim) e passados (mais recente primeiro). */
export function splitLaunches(launches: Launch[], now = new Date()): { upcoming: Launch[]; past: Launch[] } {
  // "Hoje" no fuso America/Sao_Paulo: lançamento de hoje ainda é próximo.
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(now);
  const clean = dedupeLaunches(launches);
  const isPast = (l: Launch) => Boolean(l.date) && l.date!.slice(0, 10) < today && l.datePrecision !== "season" && l.datePrecision !== "month" && l.datePrecision !== "year";
  const upcoming = clean.filter((l) => !isPast(l)).sort((a, b) => time(a) - time(b) || a.title.localeCompare(b.title, "pt-BR"));
  const past = clean.filter(isPast).sort((a, b) => time(b) - time(a) || a.title.localeCompare(b.title, "pt-BR"));
  return { upcoming, past };
}

export function formatLaunchDate(l: Launch): string {
  if (l.dateLabel) return l.dateLabel;
  if (!l.date || l.datePrecision === "unknown") return "Data a confirmar";
  const d = new Date(l.date);
  if (Number.isNaN(d.getTime())) return "Data a confirmar";
  if (l.datePrecision === "month") {
    const s = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric", timeZone: "America/Sao_Paulo" }).format(d);
    return `${s.charAt(0).toUpperCase()}${s.slice(1)} (sem dia exato)`;
  }
  if (l.datePrecision === "year") return `${d.getFullYear()} (sem data exata)`;
  if (l.datePrecision === "season") return "Estação a confirmar (sem dia exato)";
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric", timeZone: "America/Sao_Paulo" }).format(d);
}
