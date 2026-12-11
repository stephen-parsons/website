import { PERSONAL } from "@/data/portfolio";

export function MusicPlayer() {
  return (
    <div className="overflow-hidden border border-zinc-800 bg-zinc-950">
      <iframe
        title="Stephen Parsons on Spotify"
        src={PERSONAL.music.spotifyEmbedUrl}
        width="100%"
        height="152"
        style={{ border: "none", display: "block" }}
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      />
    </div>
  );
}
