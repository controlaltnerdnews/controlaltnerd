"use client";

import { useEffect } from "react";
import { COUNTER_NAMESPACE } from "@/lib/views";

/** Registra 1 visualização por matéria/sessão, ignorando robôs óbvios. */
export default function ViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    try {
      if (/bot|crawl|spider|slurp|headless|lighthouse|preview/i.test(navigator.userAgent)) return;
      const key = `can-viewed:${slug}`;
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
      fetch(
        `https://counterapi.com/api/${encodeURIComponent(COUNTER_NAMESPACE)}/view/${encodeURIComponent(slug)}`,
        { headers: { Accept: "application/json" }, keepalive: true },
      ).catch(() => undefined);
    } catch {
      // Contador é acessório: nunca pode quebrar a leitura da matéria.
    }
  }, [slug]);
  return null;
}
