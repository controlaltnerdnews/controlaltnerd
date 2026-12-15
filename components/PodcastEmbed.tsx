import { SPOTIFY_EMBED_URL } from "@/lib/site";

export default function PodcastEmbed({ compact = false }: { compact?: boolean }) {
  return (
    <iframe
      title="Player do podcast CTRL+ALT+NERD no Spotify"
      src={SPOTIFY_EMBED_URL}
      width="100%"
      height={compact ? 152 : 352}
      loading="lazy"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      className="rounded-2xl border-0"
    />
  );
}
