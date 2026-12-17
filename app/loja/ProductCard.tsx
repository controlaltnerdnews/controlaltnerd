"use client";

import { useState } from "react";
import Image from "next/image";
import { LOJA_IMAGES } from "@/lib/loja-images";

// Cores reais da camiseta tradicional na UmaPenca.
export const COLORS = [
  { id: "preto", label: "Preto", swatch: "#161616" },
  { id: "branco", label: "Branco", swatch: "#f4f4f4" },
  { id: "azul", label: "Azul", swatch: "#2654a8" },
  { id: "amarelo", label: "Amarelo", swatch: "#f4c524" },
  { id: "vermelho", label: "Vermelho", swatch: "#c62026" },
  { id: "verde", label: "Verde", swatch: "#228a48" },
  { id: "cinza-mescla", label: "Cinza Mescla", swatch: "#989898" },
] as const;

export type ColorId = (typeof COLORS)[number]["id"];

export const SIZES = ["PP", "P", "M", "G", "GG", "2GG", "3GG", "4GG"] as const;
export const FITS = ["Regular", "Babylook"] as const;

export type Product = {
  slug: string;
  title: string;
  printImage: string;
  alt: string;
  printAlt: string;
  defaultColor: ColorId;
  // Link público do produto na UmaPenca; preencher quando os produtos forem
  // aprovados. Enquanto for null, o botão leva à página geral da loja.
  productUrl: string | null;
};

/**
 * Monta a URL de compra na UmaPenca carregando a escolha do visitante
 * (cor/tamanho/modelagem) como parâmetros, para ela não se perder no caminho.
 * O formato aceito pela UmaPenca ainda está sendo confirmado; quando
 * confirmarmos, basta ajustar esta função. Enquanto isso, a página pede
 * para confirmar a escolha ao pagar.
 */
export function buildBuyUrl(
  baseUrl: string,
  choice: { color: ColorId; size: string; fit: string },
): string {
  const url = new URL(baseUrl);
  url.searchParams.set("cor", choice.color);
  url.searchParams.set("tamanho", choice.size);
  url.searchParams.set("modelagem", choice.fit.toLowerCase());
  return url.toString();
}

export default function ProductCard({
  product,
  price,
  storeUrl,
}: {
  product: Product;
  price: string;
  storeUrl: string;
}) {
  const [view, setView] = useState<"vestida" | "estampa">("vestida");
  const [color, setColor] = useState<ColorId>(product.defaultColor);
  const [size, setSize] = useState<(typeof SIZES)[number]>("M");
  const [fit, setFit] = useState<(typeof FITS)[number]>("Regular");

  const colorLabel = COLORS.find((c) => c.id === color)?.label ?? color;
  const wornImage = LOJA_IMAGES[`${product.slug}|${fit.toLowerCase()}|${color}`] ?? product.printImage;
  const name = `Camiseta ${product.title} ${colorLabel.toUpperCase()} - ${fit}`;
  const views = [
    { id: "vestida" as const, label: "Camiseta", image: wornImage, alt: `${product.alt} (cor ${colorLabel.toLowerCase()})` },
    { id: "estampa" as const, label: "Estampa", image: product.printImage, alt: product.printAlt },
  ];
  const current = views.find((v) => v.id === view) ?? views[0];
  const buyUrl = buildBuyUrl(product.productUrl ?? storeUrl, { color, size, fit });

  return (
    <article className="flex flex-col">
      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50">
        <Image
          key={current.image}
          src={current.image}
          alt={current.alt}
          width={900}
          height={1350}
          className="aspect-[2/3] w-full bg-white object-contain"
          sizes="(max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
        />
      </div>
      <div className="mt-2 flex gap-2" role="tablist" aria-label={`Vistas de ${name}`}>
        {views.map((v) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={view === v.id}
            onClick={() => setView(v.id)}
            className={`flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-lg border-2 p-1 pr-2 text-[10px] font-black uppercase ${
              view === v.id ? "border-ink bg-brand text-ink" : "border-zinc-200 bg-white text-zinc-500"
            }`}
          >
            <Image src={v.image} alt="" width={72} height={90} className="h-8 w-6 shrink-0 rounded object-cover" />
            {v.label}
          </button>
        ))}
      </div>

      <h2 className="mt-3 text-base font-bold leading-snug sm:text-lg">{name}</h2>
      <p className="mt-1 font-display text-xl sm:text-2xl">{price}</p>

      <p className="mt-3 text-[11px] font-black uppercase text-zinc-500">
        Cor: <span className="text-ink">{colorLabel}</span>
      </p>
      <div className="mt-1.5 flex flex-wrap gap-1.5" role="radiogroup" aria-label={`Cor de ${product.title}`}>
        {COLORS.map((c) => (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={color === c.id}
            aria-label={c.label}
            title={c.label}
            onClick={() => {
              setColor(c.id);
              setView("vestida");
            }}
            className={`h-6 w-6 rounded-full border-2 ${
              color === c.id ? "border-ink ring-2 ring-brand ring-offset-1" : "border-zinc-300"
            }`}
            style={{ backgroundColor: c.swatch }}
          />
        ))}
      </div>

      <p className="mt-3 text-[11px] font-black uppercase text-zinc-500">
        Tamanho: <span className="text-ink">{size}</span>
      </p>
      <div className="mt-1.5 grid grid-cols-4 gap-1.5" role="radiogroup" aria-label={`Tamanho de ${product.title}`}>
        {SIZES.map((s) => (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={size === s}
            onClick={() => setSize(s)}
            className={`rounded-lg border-2 py-1 text-[11px] font-black ${
              size === s ? "border-ink bg-brand text-ink" : "border-zinc-200 bg-white text-zinc-500"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <p className="mt-3 text-[11px] font-black uppercase text-zinc-500">Modelagem</p>
      <div className="mt-1.5 grid grid-cols-2 gap-1.5" role="radiogroup" aria-label={`Modelagem de ${product.title}`}>
        {FITS.map((f) => (
          <button
            key={f}
            type="button"
            role="radio"
            aria-checked={fit === f}
            onClick={() => { setFit(f); setView("vestida"); }}
            className={`rounded-lg border-2 py-1 text-[11px] font-black uppercase ${
              fit === f ? "border-ink bg-brand text-ink" : "border-zinc-200 bg-white text-zinc-500"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <a
        href={buyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 rounded-full bg-ink px-4 py-2.5 text-center text-sm font-black uppercase text-brand hover:bg-zinc-800"
      >
        Comprar na UmaPenca
      </a>
      <p className="mt-1.5 text-center text-[11px] font-medium text-zinc-500">
        {colorLabel} · {size} · {fit} — confirme na UmaPenca ao pagar
      </p>
    </article>
  );
}
