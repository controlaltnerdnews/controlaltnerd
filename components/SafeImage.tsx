"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/**
 * Imagem com fallback: se a origem falhar (capa externa fora do ar,
 * otimizador lento/erro), troca para o logo do portal em vez de
 * deixar um buraco branco/ícone de imagem quebrada.
 * Capas passam pelo otimizador do Next para WebP/AVIF e tamanhos responsivos.
 */
export default function SafeImage({ src, alt, ...rest }: ImageProps) {
  const [failed, setFailed] = useState(false);
  return (
    <Image
      {...rest}
      src={failed ? "/images/logo.jpg" : src}
      alt={alt}
      unoptimized={failed}
      onError={() => {
        if (!failed) setFailed(true);
      }}
    />
  );
}
