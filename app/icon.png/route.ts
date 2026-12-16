import { SITE_ICONS_BASE64 } from "@/lib/site-icons";

// Favicon 192x192 (múltiplo de 48px, como o Google pede) com a logo
// do portal sobre o amarelo da identidade.
export function GET() {
  return new Response(Buffer.from(SITE_ICONS_BASE64["192"], "base64"), {
    headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
