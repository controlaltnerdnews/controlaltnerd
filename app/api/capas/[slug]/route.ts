import { COVER_IMAGES_BASE64 } from "@/lib/cover-images";
import { BANNER_TOPO_BASE64 } from "@/lib/banner-topo-image";
import { BANNER_NOEL_BASE64 } from "@/lib/banner-noel-image";
import { QUIZ_CHAPEU_SELETOR_BASE64 } from "@/lib/quiz-chapeu-seletor-image";
import { COVER_IMAGES_1 } from "@/lib/cover-images-1";
import { COVER_IMAGES_2 } from "@/lib/cover-images-2";
import { COVER_IMAGES_3 } from "@/lib/cover-images-3";
import { COVER_IMAGES_4 } from "@/lib/cover-images-4";
import { COVER_IMAGES_5 } from "@/lib/cover-images-5";
import { COVER_IMAGES_6 } from "@/lib/cover-images-6";
import { COVER_IMAGES_7 } from "@/lib/cover-images-7";
import { COVER_IMAGES_8 } from "@/lib/cover-images-8";
import { COVER_IMAGES_9 } from "@/lib/cover-images-9";
import { COVER_IMAGES_10 } from "@/lib/cover-images-10";
import { COVER_IMAGES_11 } from "@/lib/cover-images-11";
import { COVER_IMAGES_12 } from "@/lib/cover-images-12";
import { COVER_IMAGES_13 } from "@/lib/cover-images-13";
import { COVER_IMAGES_14 } from "@/lib/cover-images-14";
import { COVER_IMAGES_15 } from "@/lib/cover-images-15";
import { COVER_IMAGES_16 } from "@/lib/cover-images-16";
import { COVER_IMAGES_17 } from "@/lib/cover-images-17";
import { COVER_IMAGES_18 } from "@/lib/cover-images-18";
import { COVER_IMAGES_19 } from "@/lib/cover-images-19";

const ALL_COVER_IMAGES: Record<string, string> = { ...COVER_IMAGES_BASE64, ...COVER_IMAGES_1, ...COVER_IMAGES_2, ...COVER_IMAGES_3, ...COVER_IMAGES_4, ...COVER_IMAGES_5, ...COVER_IMAGES_6, ...COVER_IMAGES_7, ...COVER_IMAGES_8, ...COVER_IMAGES_9, ...COVER_IMAGES_10, ...COVER_IMAGES_11, ...COVER_IMAGES_12, ...COVER_IMAGES_13, ...COVER_IMAGES_14, ...COVER_IMAGES_15, ...COVER_IMAGES_16, ...COVER_IMAGES_17, ...COVER_IMAGES_18, ...COVER_IMAGES_19, "banner-topo": BANNER_NOEL_BASE64 /* TEMP Natal ate 2026-12-26; reverter para BANNER_TOPO_BASE64 */, "quiz-chapeu-seletor": QUIZ_CHAPEU_SELETOR_BASE64 };

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const base64 = ALL_COVER_IMAGES[slug];
  if (!base64) {
    const url = new URL(request.url);
    url.pathname = `/api/capas2/${slug}`;
    return Response.redirect(url, 307);
  }
  return new Response(Buffer.from(base64, "base64"), {
    headers: {
      "Content-Type": slug === "logo-transparente" ? "image/png" : "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
