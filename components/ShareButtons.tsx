"use client";

import { useEffect, useState } from "react";

export default function ShareButtons({ title, url, imageUrl }: { title: string; url: string; imageUrl?: string }) {
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const links = [
    { name: "WhatsApp", href: `https://wa.me/?text=${encodedUrl}%0A${encodedTitle}` },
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


  async function shareStory() {
    try {
      const W = 1080, H = 1920;
      const canvas = document.createElement("canvas");
      canvas.width = W; canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "#111111"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#f5c500"; ctx.fillRect(0, 0, W, 180);
      ctx.fillStyle = "#111111"; ctx.font = "900 68px Arial, sans-serif";
      ctx.textAlign = "center"; ctx.fillText("CTRL+ALT+NERD", W / 2, 118);
      let y = 180;
      if (imageUrl) {
        const img = new Image();
        img.crossOrigin = "anonymous";
        await new Promise<void>((resolve) => { img.onload = () => resolve(); img.onerror = () => resolve(); img.src = imageUrl; });
        if (img.width) { const h = Math.round((W * img.height) / img.width); ctx.drawImage(img, 0, y, W, h); y += h; }
      }
      y += 90;
      ctx.fillStyle = "#ffffff"; ctx.font = "800 58px Arial, sans-serif"; ctx.textAlign = "left";
      const words = title.split(" "); let line = "";
      for (const w of words) {
        if (ctx.measureText(line + w).width > W - 140 && line) { ctx.fillText(line.trim(), 70, y); y += 76; line = ""; }
        line += w + " ";
      }
      if (line.trim()) { ctx.fillText(line.trim(), 70, y); y += 76; }
      y += 50;
      ctx.fillStyle = "#f5c500";
      ctx.beginPath(); ctx.roundRect(70, y, W - 140, 120, 60); ctx.fill();
      ctx.fillStyle = "#111111"; ctx.font = "900 46px Arial, sans-serif"; ctx.textAlign = "center";
      ctx.fillText("LEIA NO PORTAL", W / 2, y + 78);
      ctx.fillStyle = "#f5c500"; ctx.font = "700 44px Arial, sans-serif";
      ctx.fillText(url.replace("https://", ""), W / 2, H - 90);
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.92));
      if (!blob) return;
      const file = new File([blob], "story-ctrl-alt-nerd.jpg", { type: "image/jpeg" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title, text: url }).catch(() => undefined);
      } else {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob); a.download = "story-ctrl-alt-nerd.jpg"; a.click();
        URL.revokeObjectURL(a.href);
      }
    } catch { /* sem imagem de story neste navegador */ }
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
      <button type="button" className={buttonClass} onClick={shareStory} aria-label="Compartilhar nos stories do Instagram">
        Stories
      </button>
      <button type="button" className={buttonClass} onClick={copyLink} aria-live="polite">
        {copied ? "Link copiado!" : "Copiar link"}
      </button>
    </div>
  );
}
