import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: ["/", "/api/capas", "/api/capas2", "/api/capas3", "/api/capas4", "/api/capas5", "/api/capas6", "/api/capas7", "/capas"], disallow: ["/api/", "/busca", "/moderacao-comentarios"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
