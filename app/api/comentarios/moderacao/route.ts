import { NextResponse } from "next/server";
import { isAdmin, listForModeration, moderate } from "@/lib/comments-server";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!isAdmin(req)) return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  try {
    return NextResponse.json({ comments: await listForModeration() });
  } catch {
    return NextResponse.json({ error: "Moderação indisponível agora." }, { status: 503 });
  }
}

export async function POST(req: Request) {
  if (!isAdmin(req)) return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  let body: { id?: unknown; action?: unknown };
  try { body = await req.json(); } catch {
    return NextResponse.json({ error: "Envio inválido." }, { status: 400 });
  }
  const id = String(body.id ?? "");
  const action = body.action === "approve" || body.action === "delete" ? body.action : null;
  if (!id || !action) return NextResponse.json({ error: "Ação inválida." }, { status: 400 });
  try {
    const ok = await moderate(id, action);
    return NextResponse.json({ ok }, { status: ok ? 200 : 404 });
  } catch {
    return NextResponse.json({ error: "Moderação indisponível agora." }, { status: 503 });
  }
}
