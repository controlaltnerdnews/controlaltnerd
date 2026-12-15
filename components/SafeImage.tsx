"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/**
 * Imagem com fallback: se a origem falhar (capa externa fora do ar,
 * otimizador lento/erro), troca para o logo do portal em vez de
 * deixar um buraco branco/ícone de imagem quebrada.
 * Capas servidas por /api/capas já são JPEG dimensionado, então
 * pulam o otimizador do Next (evita dupla compressão e lentidão).
 */
export default function SafeImage({ src, alt, ...rest }: ImageProps) {
  const [failed, setFailed] = useState(false);
  const srcStr = typeof src === "string" ? src : "";
  const isCoverApi = srcStr.startsWith("/api/capas/");
  return (
    <Image
      {...rest}
      src={failed ? "/images/logo.jpg" : src}
      alt={alt}
      unoptimized={isCoverApi || failed}
      onError={() => {
        if (!failed) setFailed(true);
      }}
    />
  );
}
