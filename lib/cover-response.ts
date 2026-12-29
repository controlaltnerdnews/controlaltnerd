/**
 * Resposta das rotas /api/capas*: cache longo no navegador e no CDN da
 * Vercel, ETag para revalidação barata (304 sem decodificar de novo) e
 * reaproveitamento do Buffer decodificado enquanto a função estiver quente.
 * Objetivo: reduzir invocações/CPU das funções no plano gratuito sem mudar
 * URL, conteúdo nem visual das capas.
 */
const decoded = new Map<string, Buffer>();
const MAX_DECODED = 48;

const COVER_CACHE =
  "public, max-age=31536000, s-maxage=31536000, immutable";

export function coverResponse(
  request: Request,
  slug: string,
  base64: string,
): Response {
  const etag = `"${slug}-${base64.length}"`;
  const headers: Record<string, string> = {
    "Content-Type": slug === "logo-transparente" ? "image/png" : "image/jpeg",
    "Cache-Control": COVER_CACHE,
    "CDN-Cache-Control": COVER_CACHE,
    "Vercel-CDN-Cache-Control": COVER_CACHE,
    ETag: etag,
  };
  const ifNoneMatch = request.headers.get("if-none-match");
  if (ifNoneMatch && ifNoneMatch.includes(etag)) {
    return new Response(null, { status: 304, headers });
  }
  let buffer = decoded.get(slug);
  if (!buffer) {
    buffer = Buffer.from(base64, "base64");
    if (decoded.size >= MAX_DECODED) {
      const oldest = decoded.keys().next().value;
      if (oldest) decoded.delete(oldest);
    }
    decoded.set(slug, buffer);
  }
  return new Response(buffer as unknown as BodyInit, { headers });
}

/** Redirect da cadeia capas -> capas2 -> ... com cache: sem isso, cada
 * capa antiga pagava até 5 invocações de função por visita. O destino de
 * um slug já publicado não muda (capas novas entram na última rota). */
export function coverRedirect(
  request: Request,
  slug: string,
  nextRoute: string,
): Response {
  const url = new URL(request.url);
  url.pathname = `/api/${nextRoute}/${slug}`;
  return new Response(null, {
    status: 307,
    headers: {
      Location: url.toString(),
      "Cache-Control":
        "public, max-age=604800, s-maxage=604800, stale-while-revalidate=86400",
    },
  });
}

export function coverNotFound(): Response {
  return new Response("Capa não encontrada", {
    status: 404,
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
