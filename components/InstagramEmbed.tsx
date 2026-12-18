"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    instgrm?: { Embeds?: { process: () => void } };
  }
}

const INSTAGRAM_URL_PATTERN =
  /^https:\/\/(?:www\.)?instagram\.com\/(?:p|reel|tv)\/[A-Za-z0-9_-]+\/?(?:[?#].*)?$/;

/**
 * Embed oficial de post/reels do Instagram.
 * Uso: `instagramUrl` + `instagramAfterParagraph` no seed da matéria.
 * Sem JavaScript ou se o widget falhar, fica o link para o post.
 */
export default function InstagramEmbed({ url }: { url?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!url || !INSTAGRAM_URL_PATTERN.test(url)) return;
    const process = () => window.instgrm?.Embeds?.process();
    if (window.instgrm?.Embeds) {
      process();
      return;
    }
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.instagram.com/embed.js"]',
    );
    if (existing) {
      existing.addEventListener("load", process);
      return () => existing.removeEventListener("load", process);
    }
    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.addEventListener("load", process);
    document.body.appendChild(script);
    return () => script.removeEventListener("load", process);
  }, [url]);

  if (!url || !INSTAGRAM_URL_PATTERN.test(url)) return null;

  return (
    <div ref={containerRef} className="my-8 flex justify-center [&_.instagram-media]:max-w-full">
      <blockquote
        className="instagram-media"
        data-instgrm-permalink={url}
        data-instgrm-version="14"
        style={{ maxWidth: 540, width: "100%" }}
      >
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-amber-700 underline decoration-2 underline-offset-2 hover:text-ink"
        >
          Ver o vídeo no Instagram
        </a>
      </blockquote>
    </div>
  );
}
