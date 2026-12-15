import { COVER_IMAGES_BASE64 } from "@/lib/cover-images";

export function generateStaticParams() {
  return Object.keys(COVER_IMAGES_BASE64).map((slug) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const base64 = COVER_IMAGES_BASE64[slug];
  if (!base64) return new Response("Capa não encontrada", { status: 404 });
  return new Response(Buffer.from(base64, "base64"), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
