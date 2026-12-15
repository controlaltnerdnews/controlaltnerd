"use client";

import { useEffect, useState } from "react";

export default function ShareButtons({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const links = [
    { name: "WhatsApp", href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}` },
    { name: "X", href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}` },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    { name: "Telegram", href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}` },
  ];

  useEffect(() => {
    setCanNativeShare(typeof navigator !== "undefined" && "share" in navigator);
  }, []);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Fallback para navegadores sem Clipboard API / contexto inseguro.
      const textarea = document.createElement("textarea");
      textarea.value = url;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
      } catch {
        setCopied(false);
      } finally {
        textarea.remove();
      }
    }
    window.setTimeout(() => setCopied(false), 2500);
  }

  const buttonClass =
    "rounded-full border-2 border-ink px-3 py-1 text-sm font-bold hover:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark";

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Compartilhar matéria">
      <span className="text-sm font-black uppercase">Compartilhar:</span>
      {canNativeShare && (
        <button
          type="button"
          className={`${buttonClass} bg-brand`}
          onClick={() => navigator.share({ title, url }).catch(() => undefined)}
        >
          Compartilhar…
        </button>
      )}
      {links.map((l) => (
        <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer" className={buttonClass} aria-label={`Compartilhar no ${l.name}`}>
          {l.name}
        </a>
      ))}
      <button type="button" className={buttonClass} onClick={copyLink} aria-live="polite">
        {copied ? "Link copiado!" : "Copiar link"}
      </button>
    </div>
  );
}
