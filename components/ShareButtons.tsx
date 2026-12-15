"use client";

import { useState } from "react";

export default function ShareButtons({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const links = [
    { name: "WhatsApp", href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}` },
    { name: "X", href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}` },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    { name: "Telegram", href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}` },
  ];
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Compartilhar matéria">
      <span className="text-sm font-black uppercase">Compartilhar:</span>
      {links.map((l) => (
        <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-ink px-3 py-1 text-sm font-bold hover:bg-brand">
          {l.name}
        </a>
      ))}
      <button
        type="button"
        className="rounded-full border-2 border-ink px-3 py-1 text-sm font-bold hover:bg-brand"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
          } catch {
            setCopied(false);
          }
        }}
      >
        {copied ? "Link copiado!" : "Copiar link"}
      </button>
    </div>
  );
}
