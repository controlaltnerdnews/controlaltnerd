import { COVER_IMAGES_BASE64 } from "@/lib/cover-images";

export function GET() {
  const base64 = COVER_IMAGES_BASE64["logo-transparente"];
  return new Response(Buffer.from(base64, "base64"), {
    headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
