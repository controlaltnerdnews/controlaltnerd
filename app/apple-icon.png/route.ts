import { SITE_ICONS_BASE64 } from "@/lib/site-icons";

// Ícone 180x180 para iOS, mesma arte do favicon.
export function GET() {
  return new Response(Buffer.from(SITE_ICONS_BASE64["180"], "base64"), {
    headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
