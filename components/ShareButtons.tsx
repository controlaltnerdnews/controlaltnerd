"use client";

import { useEffect, useState } from "react";
import { jpegCoverUrl } from "@/lib/cover-url";

export default function ShareButtons({ title, url, imageUrl, category, subtitle }: { title: string; url: string; imageUrl?: string; category?: string; subtitle?: string }) {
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
      ctx.fillStyle = "#f5c500"; ctx.fillRect(0, 0, W, H);
      // elementos geek no fundo amarelo
      ctx.fillStyle = "rgba(17,17,17,0.75)";
      const glyphs = ["</>", "★", "⚡", "?", "✦"];
      let seed = 11;
      const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
      for (let i = 0; i < 90; i++) {
        ctx.font = `700 ${34 + Math.floor(rand() * 44)}px Arial, sans-serif`;
        ctx.fillText(glyphs[Math.floor(rand() * glyphs.length)], rand() * (W - 90), rand() * 1260 + 40);
      }
      const topLogo = new Image();
      await new Promise<void>((resolve) => { topLogo.onload = () => resolve(); topLogo.onerror = () => resolve(); topLogo.src = "/api/capas/logo-transparente"; });
      if (topLogo.width) {
        const lh = 300, lw = Math.round((lh * topLogo.width) / topLogo.height);
        ctx.drawImage(topLogo, (W - lw) / 2, 24, lw, lh);
      }
      ctx.fillStyle = "#111111"; ctx.textAlign = "center";
      if (category) {
        ctx.beginPath(); ctx.roundRect(W / 2 - 190, 340, 380, 96, 48); ctx.fill();
        ctx.fillStyle = "#f5c500"; ctx.font = "800 48px Arial, sans-serif";
        ctx.fillText(category.toUpperCase(), W / 2, 405);
      }
      // capa (sem a faixa inferior da imagem)
      const cx = 72, cy = 470, cw = W - 144, ch = 760;
      if (imageUrl) {
        const img = new Image();
        img.crossOrigin = "anonymous";
        await new Promise<void>((resolve) => { img.onload = () => resolve(); img.onerror = () => resolve(); img.src = jpegCoverUrl(imageUrl) ?? imageUrl; });
        if (img.width) {
          const srcH = img.height * 0.88;
          const scale = Math.max(cw / img.width, ch / srcH);
          const dw = img.width * scale, dh = srcH * scale;
          ctx.save();
          ctx.beginPath(); ctx.roundRect(cx, cy, cw, ch, 36); ctx.clip();
          ctx.drawImage(img, 0, 0, img.width, srcH, cx + (cw - dw) / 2, cy, dw, dh);
          ctx.restore();
        }
      }
      ctx.strokeStyle = "#111111"; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.roundRect(cx, cy, cw, ch, 36); ctx.stroke();
      // bloco preto inferior
      ctx.fillStyle = "#111111"; ctx.fillRect(0, H - 660, W, 660);
      ctx.fillStyle = "#ffffff"; ctx.textAlign = "left"; ctx.font = "800 58px Arial, sans-serif";
      let y = H - 560;
      const wrap = (text: string, maxW: number) => {
        const lines: string[] = []; let line = "";
        for (const w of text.split(" ")) {
          if (ctx.measureText(line + w).width > maxW && line) { lines.push(line.trim()); line = ""; }
          line += w + " ";
        }
        if (line.trim()) lines.push(line.trim());
        return lines;
      };
      for (const line of wrap(title, W - 144).slice(0, 4)) { ctx.fillText(line, 72, y); y += 76; }
      if (subtitle) {
        ctx.fillStyle = "#c8c8c8"; ctx.font = "600 38px Arial, sans-serif";
        for (const line of wrap(subtitle, W - 144).slice(0, 2)) { y += 14; ctx.fillText(line, 72, y); y += 50; }
      }
      ctx.fillStyle = "#f5c500";
      ctx.beginPath(); ctx.roundRect(140, H - 208, W - 280, 136, 68); ctx.fill();
      ctx.fillStyle = "#111111"; ctx.font = "900 52px Arial, sans-serif"; ctx.textAlign = "center";
      ctx.fillText("LEIA A MATÉRIA", W / 2, H - 122);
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
    "inline-flex items-center justify-center rounded-full border-2 border-ink px-3 py-1 text-center text-sm font-bold hover:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark";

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
      <button type="button" className={buttonClass} onClick={shareStory} aria-label="Compartilhar no Instagram">
        Instagram
      </button>
      <button type="button" className={buttonClass} onClick={copyLink} aria-live="polite">
        {copied ? "Link copiado!" : "Copiar link"}
      </button>
    </div>
  );
}
