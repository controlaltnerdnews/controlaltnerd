/**
 * Capas no site são arquivos estáticos /capas/<slug>.svg (JPEG embutido,
 * servido pelo CDN sem acordar função — otimização de CPU de 2026-12-30).
 * Para OG/Twitter/JSON-LD e para o canvas do story, redes sociais não
 * renderizam SVG: nesses casos volta para a rota JPEG /api/capas/<slug>,
 * que segue viva (invocação rara, só crawler/compartilhamento).
 */
export function jpegCoverUrl(imageUrl?: string): string | undefined {
  if (!imageUrl) return imageUrl;
  const match = imageUrl.match(/^\/capas\/([a-z0-9-]+)\.svg(?:\?.*)?$/);
  return match ? `/api/capas/${match[1]}` : imageUrl;
}
