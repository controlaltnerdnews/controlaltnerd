import { coverNotFound, coverResponse } from "@/lib/cover-response";
import { COVER_IMAGES_386 } from "@/lib/cover-images-386";
import { COVER_IMAGES_387 } from "@/lib/cover-images-387";
import { COVER_IMAGES_388 } from "@/lib/cover-images-388";
import { COVER_IMAGES_389 } from "@/lib/cover-images-389";
import { COVER_IMAGES_390 } from "@/lib/cover-images-390";
import { COVER_IMAGES_391 } from "@/lib/cover-images-391";
import { COVER_IMAGES_392 } from "@/lib/cover-images-392";

const ALL_COVER_IMAGES: Record<string, string> = { ...COVER_IMAGES_386, ...COVER_IMAGES_387, ...COVER_IMAGES_388, ...COVER_IMAGES_389, ...COVER_IMAGES_390, ...COVER_IMAGES_391, ...COVER_IMAGES_392 };

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const base64 = ALL_COVER_IMAGES[slug];
  if (!base64) return coverNotFound();
  return coverResponse(request, slug, base64);
}
