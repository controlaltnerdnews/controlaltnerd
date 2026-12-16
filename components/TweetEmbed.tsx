"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    twttr?: {
      widgets?: {
        load: (element?: HTMLElement | null) => void;
      };
    };
  }
}

const TWEET_URL_PATTERN =
  /^https:\/\/(?:www\.)?(?:x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+(?:[/?#].*)?$/;

/**
 * Embed oficial de post do X/Twitter.
 * Uso nas matérias: preencher `tweetUrl` no seed (lib/local-articles.ts)
 * com a URL pública do post, ex.: https://x.com/usuario/status/1234567890
 * e `tweetAfterParagraph` com o índice do parágrafo que cita o post
 * ("fulano disse no X:") para o embed entrar logo abaixo dele, com a
 * matéria continuando depois. Sem o índice, o embed fica no fim do corpo.
 * Sem JavaScript ou se o widget do X falhar, fica o link para o post.
 */
export default function TweetEmbed({ url }: { url?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!url || !TWEET_URL_PATTERN.test(url)) return;

    const loadWidgets = () => window.twttr?.widgets?.load(containerRef.current);

    if (window.twttr?.widgets) {
      loadWidgets();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://platform.twitter.com/widgets.js"]',
    );
    if (existing) {
      existing.addEventListener("load", loadWidgets);
      return () => existing.removeEventListener("load", loadWidgets);
    }

    const script = document.createElement("script");
    script.src = "https://platform.twitter.com/widgets.js";
    script.async = true;
    script.charset = "utf-8";
    script.addEventListener("load", loadWidgets);
    document.body.appendChild(script);
    return () => script.removeEventListener("load", loadWidgets);
  }, [url]);

  if (!url || !TWEET_URL_PATTERN.test(url)) return null;

  return (
    <div ref={containerRef} className="my-8 flex justify-center [&_.twitter-tweet]:max-w-full">
      <blockquote className="twitter-tweet" data-lang="pt" data-dnt="true">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-amber-700 underline decoration-2 underline-offset-2 hover:text-ink"
        >
          Ver o post no X
        </a>
      </blockquote>
    </div>
  );
}
