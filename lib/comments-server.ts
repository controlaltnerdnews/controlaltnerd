import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import { neon } from "@neondatabase/serverless";

/**
 * Comentários próprios do portal (aprovado por Lufe em 2026-12-18).
 * Banco: Postgres gratuito do Neon via integração da Vercel
 * (variável DATABASE_URL injetada automaticamente ao conectar).
 * Sem DATABASE_URL em produção, a caixa não aparece (nada quebrado no ar).
 * Em desenvolvimento local, usa memória para testar enviar/listar/moderar.
 * Moderação: comentário com link ou palavra barrada nasce "pending" e só
 * aparece após aprovação em /moderacao-comentarios (token COMMENTS_ADMIN_TOKEN).
 */

export type CommentStatus = "approved" | "pending";
export interface PortalComment {
  id: string;
  slug: string;
  name: string;
  text: string;
  status: CommentStatus;
  createdAt: string;
}

const DATABASE_URL = process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
export const commentsEnabled = Boolean(DATABASE_URL) || process.env.NODE_ENV !== "production";

const BLOCKED = [
  "casino", "cassino", "aposta", "bet365", "pix gratis", "pix grátis",
  "ganhe dinheiro", "renda extra", "viagra", "porno", "pornô", "sexo gratis",
  "onlyfans", "telegram.me", "whatsapp.com", "bit.ly", "tinyurl",
];
const LINK_RE = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|me|br|xyz|top|click|bet)\b)/i;

export function needsModeration(name: string, text: string): boolean {
  const hay = `${name} ${text}`.toLowerCase();
  return LINK_RE.test(hay) || BLOCKED.some((w) => hay.includes(w));
}

export function clean(value: unknown, max: number): string {
  return String(value ?? "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function ipHash(req: Request): string {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  return createHash("sha256").update(`can-comments:${ip}`).digest("hex").slice(0, 32);
}

export function isAdmin(req: Request): boolean {
  const expected = process.env.COMMENTS_ADMIN_TOKEN || "";
  const given = req.headers.get("x-admin-token") || "";
  if (!expected || given.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(given), Buffer.from(expected));
}

// ---- armazenamento ----
type Row = PortalComment & { ipHash: string };
const memory: Row[] = (globalThis as { __canComments?: Row[] }).__canComments ??= [];

function sql() {
  return neon(DATABASE_URL);
}

let tableReady: Promise<void> | null = null;
function ensureTable(): Promise<void> {
  tableReady ??= (async () => {
    const q = sql();
    await q`CREATE TABLE IF NOT EXISTS comments (
      id TEXT PRIMARY KEY, slug TEXT NOT NULL, name TEXT NOT NULL,
      text TEXT NOT NULL, status TEXT NOT NULL, ip_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
    await q`CREATE INDEX IF NOT EXISTS comments_slug_status ON comments (slug, status, created_at)`;
  })();
  return tableReady;
}

export async function listComments(slug: string): Promise<PortalComment[]> {
  if (!DATABASE_URL) {
    return memory.filter((c) => c.slug === slug && c.status === "approved")
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt)).slice(-100)
      .map(({ ipHash: _omit, ...c }) => c);
  }
  await ensureTable();
  const rows = await sql()`SELECT id, slug, name, text, status, created_at
    FROM comments WHERE slug = ${slug} AND status = 'approved'
    ORDER BY created_at ASC LIMIT 100`;
  return rows.map(toComment);
}

export async function recentCount(hash: string): Promise<number> {
  const since = Date.now() - 10 * 60 * 1000;
  if (!DATABASE_URL) {
    return memory.filter((c) => c.ipHash === hash && Date.parse(c.createdAt) > since).length;
  }
  await ensureTable();
  const rows = await sql()`SELECT count(*)::int AS n FROM comments
    WHERE ip_hash = ${hash} AND created_at > now() - interval '10 minutes'`;
  return Number(rows[0]?.n ?? 0);
}

export async function addComment(slug: string, name: string, text: string, hash: string): Promise<PortalComment> {
  const comment: Row = {
    id: randomUUID(), slug, name, text,
    status: needsModeration(name, text) ? "pending" : "approved",
    createdAt: new Date().toISOString(), ipHash: hash,
  };
  if (!DATABASE_URL) { memory.push(comment); const { ipHash: _omit, ...pub } = comment; return pub; }
  await ensureTable();
  await sql()`INSERT INTO comments (id, slug, name, text, status, ip_hash)
    VALUES (${comment.id}, ${slug}, ${name}, ${text}, ${comment.status}, ${hash})`;
  return comment;
}

export async function listForModeration(): Promise<PortalComment[]> {
  if (!DATABASE_URL) {
    return [...memory].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 100)
      .map(({ ipHash: _omit, ...c }) => c);
  }
  await ensureTable();
  const rows = await sql()`SELECT id, slug, name, text, status, created_at
    FROM comments ORDER BY (status = 'pending') DESC, created_at DESC LIMIT 100`;
  return rows.map(toComment);
}

export async function moderate(id: string, action: "approve" | "delete"): Promise<boolean> {
  if (!DATABASE_URL) {
    const i = memory.findIndex((c) => c.id === id);
    if (i < 0) return false;
    if (action === "delete") memory.splice(i, 1);
    else memory[i].status = "approved";
    return true;
  }
  await ensureTable();
  const rows = action === "delete"
    ? await sql()`DELETE FROM comments WHERE id = ${id} RETURNING id`
    : await sql()`UPDATE comments SET status = 'approved' WHERE id = ${id} RETURNING id`;
  return rows.length > 0;
}

function toComment(r: Record<string, unknown>): PortalComment {
  return {
    id: String(r.id), slug: String(r.slug), name: String(r.name),
    text: String(r.text), status: r.status === "pending" ? "pending" : "approved",
    createdAt: new Date(String(r.created_at)).toISOString(),
  };
}
