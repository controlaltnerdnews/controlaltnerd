import { COVER_IMAGES_40 } from "@/lib/cover-images-40";
import { COVER_IMAGES_41 } from "@/lib/cover-images-41";
import { COVER_IMAGES_42 } from "@/lib/cover-images-42";
import { COVER_IMAGES_43 } from "@/lib/cover-images-43";
import { COVER_IMAGES_44 } from "@/lib/cover-images-44";
import { COVER_IMAGES_45 } from "@/lib/cover-images-45";
import { COVER_IMAGES_46 } from "@/lib/cover-images-46";
import { COVER_IMAGES_47 } from "@/lib/cover-images-47";
import { COVER_IMAGES_48 } from "@/lib/cover-images-48";
import { COVER_IMAGES_49 } from "@/lib/cover-images-49";
import { COVER_IMAGES_50 } from "@/lib/cover-images-50";
import { COVER_IMAGES_51 } from "@/lib/cover-images-51";
import { COVER_IMAGES_52 } from "@/lib/cover-images-52";
import { COVER_IMAGES_53 } from "@/lib/cover-images-53";
import { COVER_IMAGES_54 } from "@/lib/cover-images-54";
import { COVER_IMAGES_55 } from "@/lib/cover-images-55";
import { COVER_IMAGES_56 } from "@/lib/cover-images-56";
import { COVER_IMAGES_57 } from "@/lib/cover-images-57";
import { COVER_IMAGES_58 } from "@/lib/cover-images-58";
import { COVER_IMAGES_59 } from "@/lib/cover-images-59";

const ALL_COVER_IMAGES: Record<string, string> = { ...COVER_IMAGES_40, ...COVER_IMAGES_41, ...COVER_IMAGES_42, ...COVER_IMAGES_43, ...COVER_IMAGES_44, ...COVER_IMAGES_45, ...COVER_IMAGES_46, ...COVER_IMAGES_47, ...COVER_IMAGES_48, ...COVER_IMAGES_49, ...COVER_IMAGES_50, ...COVER_IMAGES_51, ...COVER_IMAGES_52, ...COVER_IMAGES_53, ...COVER_IMAGES_54, ...COVER_IMAGES_55, ...COVER_IMAGES_56, ...COVER_IMAGES_57, ...COVER_IMAGES_58, ...COVER_IMAGES_59 };

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const base64 = ALL_COVER_IMAGES[slug];
  if (!base64) {
    const url = new URL(request.url);
    url.pathname = `/api/capas4/${slug}`;
    return Response.redirect(url, 307);
  }
  return new Response(Buffer.from(base64, "base64"), {
    headers: {
      "Content-Type": slug === "logo-transparente" ? "image/png" : "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
