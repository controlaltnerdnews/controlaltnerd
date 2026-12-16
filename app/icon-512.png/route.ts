import { SITE_ICONS_BASE64 } from "@/lib/site-icons";

// Ícone 512x512 declarado no manifest e no metadata, para o Google
// usar a logo do portal nos resultados em vez do globo genérico.
export function GET() {
  return new Response(Buffer.from(SITE_ICONS_BASE64["512"], "base64"), {
    headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
