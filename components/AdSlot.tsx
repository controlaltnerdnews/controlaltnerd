import Script from "next/script";

/**
 * Espaço de publicidade claramente identificado.
 * O AdSense só é carregado se NEXT_PUBLIC_ADSENSE_CLIENT_ID estiver definido.
 */
export default function AdSlot({ slot, label = "Publicidade" }: { slot?: string; label?: string }) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  return (
    <aside aria-label={label} className="my-8 overflow-hidden rounded-2xl border-2 border-dashed border-zinc-300 bg-smoke p-4 text-center">
      <p className="text-[11px] font-black uppercase tracking-widest text-zinc-500">{label}</p>
      {client && slot ? (
        <>
          <Script
            id="adsbygoogle-js"
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
            crossOrigin="anonymous"
            strategy="lazyOnload"
          />
          <ins
            className="adsbygoogle block"
            style={{ display: "block" }}
            data-ad-client={client}
            data-ad-slot={slot}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </>
      ) : (
        <p className="py-6 text-sm text-zinc-500">Espaço reservado para anúncio ou publieditorial.</p>
      )}
    </aside>
  );
}
