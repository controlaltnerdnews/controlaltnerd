import { COVER_IMAGES_60 } from "@/lib/cover-images-60";
import { COVER_IMAGES_61 } from "@/lib/cover-images-61";
import { COVER_IMAGES_62 } from "@/lib/cover-images-62";
import { COVER_IMAGES_63 } from "@/lib/cover-images-63";
import { COVER_IMAGES_64 } from "@/lib/cover-images-64";
import { COVER_IMAGES_65 } from "@/lib/cover-images-65";
import { COVER_IMAGES_66 } from "@/lib/cover-images-66";
import { COVER_IMAGES_67 } from "@/lib/cover-images-67";
import { COVER_IMAGES_68 } from "@/lib/cover-images-68";
import { COVER_IMAGES_69 } from "@/lib/cover-images-69";
import { COVER_IMAGES_70 } from "@/lib/cover-images-70";
import { COVER_IMAGES_71 } from "@/lib/cover-images-71";
import { COVER_IMAGES_72 } from "@/lib/cover-images-72";
import { COVER_IMAGES_73 } from "@/lib/cover-images-73";
import { COVER_IMAGES_74 } from "@/lib/cover-images-74";
import { COVER_IMAGES_75 } from "@/lib/cover-images-75";
import { COVER_IMAGES_76 } from "@/lib/cover-images-76";
import { COVER_IMAGES_77 } from "@/lib/cover-images-77";
import { COVER_IMAGES_79 } from "@/lib/cover-images-79";
import { COVER_IMAGES_80 } from "@/lib/cover-images-80";
import { COVER_IMAGES_81 } from "@/lib/cover-images-81";
import { COVER_IMAGES_82 } from "@/lib/cover-images-82";
import { COVER_IMAGES_83 } from "@/lib/cover-images-83";
import { COVER_IMAGES_84 } from "@/lib/cover-images-84";
import { COVER_IMAGES_85 } from "@/lib/cover-images-85";
import { COVER_IMAGES_86 } from "@/lib/cover-images-86";
import { COVER_IMAGES_87 } from "@/lib/cover-images-87";

const ALL_COVER_IMAGES: Record<string, string> = { ...COVER_IMAGES_60, ...COVER_IMAGES_61, ...COVER_IMAGES_62, ...COVER_IMAGES_63, ...COVER_IMAGES_64, ...COVER_IMAGES_65, ...COVER_IMAGES_66, ...COVER_IMAGES_67, ...COVER_IMAGES_68, ...COVER_IMAGES_69, ...COVER_IMAGES_70, ...COVER_IMAGES_71, ...COVER_IMAGES_72, ...COVER_IMAGES_73, ...COVER_IMAGES_74, ...COVER_IMAGES_75, ...COVER_IMAGES_76, ...COVER_IMAGES_77, ...COVER_IMAGES_79, ...COVER_IMAGES_80, ...COVER_IMAGES_81, ...COVER_IMAGES_82, ...COVER_IMAGES_83, ...COVER_IMAGES_84, ...COVER_IMAGES_85, ...COVER_IMAGES_86, ...COVER_IMAGES_87 };

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const base64 = ALL_COVER_IMAGES[slug];
  if (!base64) return new Response("Capa não encontrada", { status: 404 });
  return new Response(Buffer.from(base64, "base64"), {
    headers: {
      "Content-Type": slug === "logo-transparente" ? "image/png" : "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
