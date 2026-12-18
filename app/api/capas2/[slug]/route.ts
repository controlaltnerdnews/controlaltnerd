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
import { COVER_IMAGES_78 } from "@/lib/cover-images-78";
import { COVER_IMAGES_79 } from "@/lib/cover-images-79";

const ALL_COVER_IMAGES: Record<string, string> = { ...COVER_IMAGES_40, ...COVER_IMAGES_41, ...COVER_IMAGES_42, ...COVER_IMAGES_43, ...COVER_IMAGES_44, ...COVER_IMAGES_45, ...COVER_IMAGES_46, ...COVER_IMAGES_47, ...COVER_IMAGES_48, ...COVER_IMAGES_49, ...COVER_IMAGES_50, ...COVER_IMAGES_51, ...COVER_IMAGES_52, ...COVER_IMAGES_53, ...COVER_IMAGES_54, ...COVER_IMAGES_55, ...COVER_IMAGES_56, ...COVER_IMAGES_57, ...COVER_IMAGES_58, ...COVER_IMAGES_59, ...COVER_IMAGES_60, ...COVER_IMAGES_61, ...COVER_IMAGES_62, ...COVER_IMAGES_63, ...COVER_IMAGES_64, ...COVER_IMAGES_65, ...COVER_IMAGES_66, ...COVER_IMAGES_67, ...COVER_IMAGES_68, ...COVER_IMAGES_69, ...COVER_IMAGES_70, ...COVER_IMAGES_71, ...COVER_IMAGES_72, ...COVER_IMAGES_73, ...COVER_IMAGES_74, ...COVER_IMAGES_75, ...COVER_IMAGES_76, ...COVER_IMAGES_77, ...COVER_IMAGES_78, ...COVER_IMAGES_79 };

export function generateStaticParams() {
  return Object.keys(ALL_COVER_IMAGES).map((slug) => ({ slug }));
}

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
