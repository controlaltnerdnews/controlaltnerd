import { COVER_IMAGES_BASE64 } from "@/lib/cover-images";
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
import { COVER_IMAGES_20 } from "@/lib/cover-images-20";
import { COVER_IMAGES_21 } from "@/lib/cover-images-21";
import { COVER_IMAGES_22 } from "@/lib/cover-images-22";
import { COVER_IMAGES_23 } from "@/lib/cover-images-23";
import { COVER_IMAGES_24 } from "@/lib/cover-images-24";
import { COVER_IMAGES_25 } from "@/lib/cover-images-25";
import { COVER_IMAGES_26 } from "@/lib/cover-images-26";
import { COVER_IMAGES_27 } from "@/lib/cover-images-27";
import { COVER_IMAGES_28 } from "@/lib/cover-images-28";
import { COVER_IMAGES_29 } from "@/lib/cover-images-29";
import { COVER_IMAGES_30 } from "@/lib/cover-images-30";
import { COVER_IMAGES_31 } from "@/lib/cover-images-31";
import { COVER_IMAGES_32 } from "@/lib/cover-images-32";
import { COVER_IMAGES_33 } from "@/lib/cover-images-33";
import { COVER_IMAGES_34 } from "@/lib/cover-images-34";
import { COVER_IMAGES_35 } from "@/lib/cover-images-35";
import { COVER_IMAGES_36 } from "@/lib/cover-images-36";
import { COVER_IMAGES_37 } from "@/lib/cover-images-37";
import { COVER_IMAGES_38 } from "@/lib/cover-images-38";
import { COVER_IMAGES_39 } from "@/lib/cover-images-39";
import { COVER_IMAGES_40 } from "@/lib/cover-images-40";
import { COVER_IMAGES_41 } from "@/lib/cover-images-41";
import { COVER_IMAGES_42 } from "@/lib/cover-images-42";
import { COVER_IMAGES_43 } from "@/lib/cover-images-43";
import { COVER_IMAGES_44 } from "@/lib/cover-images-44";
import { COVER_IMAGES_45 } from "@/lib/cover-images-45";
import { COVER_IMAGES_46 } from "@/lib/cover-images-46";
import { COVER_IMAGES_47 } from "@/lib/cover-images-47";
import { COVER_IMAGES_48 } from "@/lib/cover-images-48";

const ALL_COVER_IMAGES = { ...COVER_IMAGES_BASE64, ...COVER_IMAGES_1, ...COVER_IMAGES_2, ...COVER_IMAGES_3, ...COVER_IMAGES_4, ...COVER_IMAGES_5, ...COVER_IMAGES_6, ...COVER_IMAGES_7, ...COVER_IMAGES_8, ...COVER_IMAGES_9, ...COVER_IMAGES_10, ...COVER_IMAGES_11, ...COVER_IMAGES_12, ...COVER_IMAGES_13, ...COVER_IMAGES_14, ...COVER_IMAGES_15, ...COVER_IMAGES_16, ...COVER_IMAGES_17, ...COVER_IMAGES_18, ...COVER_IMAGES_19, ...COVER_IMAGES_20, ...COVER_IMAGES_21, ...COVER_IMAGES_22, ...COVER_IMAGES_23, ...COVER_IMAGES_24, ...COVER_IMAGES_25, ...COVER_IMAGES_26, ...COVER_IMAGES_27, ...COVER_IMAGES_28, ...COVER_IMAGES_29, ...COVER_IMAGES_30, ...COVER_IMAGES_31, ...COVER_IMAGES_32, ...COVER_IMAGES_33, ...COVER_IMAGES_34, ...COVER_IMAGES_35, ...COVER_IMAGES_36, ...COVER_IMAGES_37, ...COVER_IMAGES_38, ...COVER_IMAGES_39, ...COVER_IMAGES_40, ...COVER_IMAGES_41, ...COVER_IMAGES_42, ...COVER_IMAGES_43, ...COVER_IMAGES_44, ...COVER_IMAGES_45, ...COVER_IMAGES_46, ...COVER_IMAGES_47, ...COVER_IMAGES_48 };

export function generateStaticParams() {
  return Object.keys(ALL_COVER_IMAGES).map((slug) => ({ slug }));
}

export async function GET(
  _request: Request,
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
