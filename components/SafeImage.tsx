"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/**
 * Imagem com fallback: se a origem falhar (capa externa fora do ar),
 * troca para o logo do portal em vez de deixar um buraco branco/ícone
 * de imagem quebrada.
 * Capas locais (/api/capas*) são servidas direto, SEM o otimizador do
 * Next/Vercel: em 2026-12-24 as capas sumiram no PC porque os tamanhos
 * grandes de desktop dependiam de transformações novas do otimizador
 * (limite gratuito já em 75% em 2026-12-23). O JPEG original já é 16:9
 * e leve; direto, carrega em qualquer tela e não consome a cota.
 */
export default function SafeImage({ src, alt, ...rest }: ImageProps) {
  const [failed, setFailed] = useState(false);
  const isLocalCover = typeof src === "string" && /^\/(api\/capas[0-9]*|capas)\//.test(src);
  return (
    <Image
      {...rest}
      src={failed ? "/images/logo.jpg" : src}
      alt={alt}
      unoptimized={failed || isLocalCover}
      onError={() => {
        if (!failed) setFailed(true);
      }}
    />
  );
}
