import { NextResponse } from "next/server";
import {
  addComment, clean, commentsEnabled, ipHash, listComments, recentCount,
} from "@/lib/comments-server";

export const dynamic = "force-dynamic";

const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,180}$/;

export async function GET(req: Request) {
  if (!commentsEnabled) return NextResponse.json({ comments: [], enabled: false });
  const slug = new URL(req.url).searchParams.get("slug") || "";
  if (!SLUG_RE.test(slug)) return NextResponse.json({ error: "Matéria inválida." }, { status: 400 });
  try {
    // Cache curto no CDN: leitura de comentários é a rota dinâmica mais
    // chamada (toda visita a matéria); 15s poupa função+banco sem atrasar
    // quem acabou de comentar (o cliente força leitura fresca após postar).
    return NextResponse.json(
      { comments: await listComments(slug), enabled: true },
      {
        headers: {
          "Cache-Control":
            "public, max-age=15, s-maxage=15, stale-while-revalidate=60",
        },
      },
    );
  } catch {
    return NextResponse.json({ error: "Comentários indisponíveis agora." }, { status: 503 });
  }
}

export async function POST(req: Request) {
  if (!commentsEnabled) return NextResponse.json({ error: "Comentários indisponíveis agora." }, { status: 503 });
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch {
    return NextResponse.json({ error: "Envio inválido." }, { status: 400 });
  }
  // Honeypot anti-spam: campo invisível que só robô preenche.
  if (clean(body.website, 100)) return NextResponse.json({ ok: true, status: "pending" });

  const slug = clean(body.slug, 181);
  const parentId = clean(body.parentId, 64) || null;
  const name = clean(body.name, 40);
  const text = clean(body.text, 1000);
  if (!SLUG_RE.test(slug)) return NextResponse.json({ error: "Matéria inválida." }, { status: 400 });
  if (name.length < 2) return NextResponse.json({ error: "Escreve seu nome (pelo menos 2 letras)." }, { status: 400 });
  if (text.length < 2) return NextResponse.json({ error: "Escreve um comentário um pouquinho maior." }, { status: 400 });

  try {
    const hash = ipHash(req);
    if ((await recentCount(hash)) >= 3) {
      return NextResponse.json(
        { error: "Calma aí: muitos comentários seguidos. Tenta de novo em alguns minutos." },
        { status: 429 },
      );
    }
    const comment = await addComment(slug, name, text, hash, parentId);
    if (!comment) {
      return NextResponse.json({ error: "Comentário original não encontrado." }, { status: 400 });
    }
    return NextResponse.json({ ok: true, status: comment.status, comment });
  } catch {
    return NextResponse.json({ error: "Não conseguimos enviar agora. Tenta de novo." }, { status: 503 });
  }
}
