import type { Metadata } from "next";
import ProductCard, { type Product } from "./ProductCard";
import { STORE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Loja — Camisetas",
  description:
    "Camisetas oficiais do CTRL+ALT+NERD: estampas de RPG, games, anime e cultura pop, produzidas sob demanda pela UmaPenca.",
};

const PRICE = "R$ 89,90";

const PRODUCTS: Product[] = [
  {
    slug: "acerto-critico",
    title: "Acerto Crítico",
    printImage: "/api/capas/loja-acerto-critico",
    alt: "Modelo vestindo camiseta com estampa Acerto Crítico: dado d20 em chamas com asas de dragão",
    printAlt: "Estampa Acerto Crítico sozinha, sem a camiseta",
    defaultColor: "preto",
    productUrl: "https://umapenca.com/ctrlaltnerd/camiseta/acerto-critico-500601.html",
  },
  {
    slug: "insira-ficha",
    title: "Insira Ficha",
    printImage: "/api/capas/loja-insira-ficha",
    alt: "Modelo vestindo camiseta com estampa Insira Ficha: fliperama arcade neon retrô",
    printAlt: "Estampa Insira Ficha sozinha, sem a camiseta",
    defaultColor: "preto",
    productUrl: "https://umapenca.com/ctrlaltnerd/camiseta/insira-ficha-500603.html",
  },
  {
    slug: "exploracao-espacial",
    title: "Exploração Espacial",
    printImage: "/api/capas/loja-exploracao-espacial",
    alt: "Modelo vestindo camiseta com estampa Exploração Espacial: emblema circular com astronauta",
    printAlt: "Estampa Exploração Espacial sozinha, sem a camiseta",
    defaultColor: "preto",
    productUrl: "https://umapenca.com/ctrlaltnerd/camiseta/exploracao-espacial-500604.html",
  },
  {
    slug: "gato-de-schrodinger",
    title: "O Gato de Schrödinger",
    printImage: "/api/capas/loja-gato-de-schrodinger",
    alt: "Modelo vestindo camiseta com estampa O Gato de Schrödinger: gatinho em caixa de papelão com fórmulas",
    printAlt: "Estampa O Gato de Schrödinger sozinha, sem a camiseta",
    defaultColor: "branco",
    productUrl: "https://umapenca.com/ctrlaltnerd/camiseta/o-gato-de-schrodinger-500606.html",
  },
  {
    slug: "erro-critico",
    title: "Erro Crítico",
    printImage: "/api/capas/loja-erro-critico",
    alt: "Modelo vestindo camiseta com estampa Erro Crítico: dado d20 rachado mostrando o número 1",
    printAlt: "Estampa Erro Crítico sozinha, sem a camiseta",
    defaultColor: "preto",
    productUrl: "https://umapenca.com/ctrlaltnerd/camiseta/erro-critico-500608.html",
  },
  {
    slug: "mecha",
    title: "Mecha",
    printImage: "/api/capas/loja-mecha",
    alt: "Modelo vestindo camiseta com estampa Mecha: cabeça de robô gigante com flores de cerejeira",
    printAlt: "Estampa Mecha sozinha, sem a camiseta",
    defaultColor: "preto",
    productUrl: "https://umapenca.com/ctrlaltnerd/camiseta/mecha-unidade-de-reparo-500609.html",
  },
];

export default function StorePage() {
  return (
    <div className="py-8">
      <p className="text-sm font-bold text-zinc-500">
        Início <span aria-hidden="true">·</span> <span className="text-ink">Loja</span>
      </p>
      <h1 className="mt-2 font-display text-5xl uppercase sm:text-6xl">Camisetas</h1>
      <p className="mt-3 max-w-2xl font-medium text-zinc-600">
        Estampas exclusivas de RPG, games, anime e cultura pop do CTRL+ALT+NERD. Escolha a cor, o tamanho e a
        modelagem aqui e finalize o pagamento na UmaPenca, que produz sob demanda e entrega em todo o Brasil.
      </p>
      <p className="mt-4 inline-block rounded-full bg-brand px-4 py-2 text-sm font-black uppercase text-ink">
        Vendas abertas — entrega para todo o Brasil
      </p>

      <section
        className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3 xl:grid-cols-4"
        aria-label="Camisetas"
      >
        {PRODUCTS.map((product) => (
          <ProductCard key={product.slug} product={product} price={PRICE} storeUrl={STORE_URL} />
        ))}
      </section>

      <section className="mt-12 rounded-3xl bg-smoke p-6 sm:p-10">
        <h2 className="font-display text-3xl uppercase">Como funciona</h2>
        <p className="mt-3 max-w-2xl text-zinc-700">
          A compra é feita na nossa loja na UmaPenca, que produz, embala e entrega cada camiseta sob demanda — sem
          estoque parado e com pagamento seguro por lá. Escolha sua estampa, cor, tamanho e modelagem aqui e confirme a mesma combinação ao finalizar na UmaPenca.
        </p>
        <a
          href={STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block rounded-full bg-ink px-6 py-3 font-black uppercase text-brand hover:bg-zinc-800"
        >
          Visitar a loja na UmaPenca
        </a>
      </section>
    </div>
  );
}
