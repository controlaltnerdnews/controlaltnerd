import { coverNotFound, coverResponse } from "@/lib/cover-response";
import { COVER_IMAGES_386 } from "@/lib/cover-images-386";
import { COVER_IMAGES_387 } from "@/lib/cover-images-387";
import { COVER_IMAGES_388 } from "@/lib/cover-images-388";
import { COVER_IMAGES_389 } from "@/lib/cover-images-389";
import { COVER_IMAGES_390 } from "@/lib/cover-images-390";
import { COVER_IMAGES_391 } from "@/lib/cover-images-391";
import { COVER_IMAGES_392 } from "@/lib/cover-images-392";
import { COVER_IMAGES_393 } from "@/lib/cover-images-393";
import { COVER_IMAGES_394 } from "@/lib/cover-images-394";
import { COVER_IMAGES_395 } from "@/lib/cover-images-395";
import { COVER_IMAGES_396 } from "@/lib/cover-images-396";
import { COVER_IMAGES_397 } from "@/lib/cover-images-397";
import { COVER_IMAGES_398 } from "@/lib/cover-images-398";
import { COVER_IMAGES_399 } from "@/lib/cover-images-399";
import { COVER_IMAGES_400 } from "@/lib/cover-images-400";
import { COVER_IMAGES_401 } from "@/lib/cover-images-401";
import { COVER_IMAGES_402 } from "@/lib/cover-images-402";

const ALL_COVER_IMAGES: Record<string, string> = { ...COVER_IMAGES_386, ...COVER_IMAGES_387, ...COVER_IMAGES_388, ...COVER_IMAGES_389, ...COVER_IMAGES_390, ...COVER_IMAGES_391, ...COVER_IMAGES_392, ...COVER_IMAGES_393, ...COVER_IMAGES_394, ...COVER_IMAGES_395, ...COVER_IMAGES_396, ...COVER_IMAGES_397, ...COVER_IMAGES_398, ...COVER_IMAGES_399, ...COVER_IMAGES_400, ...COVER_IMAGES_401, ...COVER_IMAGES_402 };

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const base64 = ALL_COVER_IMAGES[slug];
  if (!base64) return coverNotFound();
  return coverResponse(request, slug, base64);
}
