import { useEffect, useState } from "react";

interface ChessRatingBucket {
  last?: { rating: number };
  best?: { rating: number };
  record?: { win: number; loss: number; draw: number };
}

interface ChessStatsResponse {
  chess_rapid?: ChessRatingBucket;
  chess_blitz?: ChessRatingBucket;
  chess_bullet?: ChessRatingBucket;
  tactics?: { highest?: { rating: number } };
}

interface StatTile {
  label: string;
  rating: number;
  sublabel: string;
}

const STATS_URL = "https://api.chess.com/pub/player/stevopar/stats";

function buildTiles(data: ChessStatsResponse): StatTile[] {
  const tiles: StatTile[] = [];

  if (data.chess_rapid?.last?.rating) {
    tiles.push({
      label: "Rapid",
      rating: data.chess_rapid.last.rating,
      sublabel: data.chess_rapid.best?.rating
        ? `Best ${data.chess_rapid.best.rating}`
        : "Current",
    });
  }

  if (data.chess_blitz?.last?.rating) {
    tiles.push({
      label: "Blitz",
      rating: data.chess_blitz.last.rating,
      sublabel: data.chess_blitz.best?.rating
        ? `Best ${data.chess_blitz.best.rating}`
        : "Current",
    });
  }

  if (data.chess_bullet?.last?.rating) {
    tiles.push({
      label: "Bullet",
      rating: data.chess_bullet.last.rating,
      sublabel: data.chess_bullet.best?.rating
        ? `Best ${data.chess_bullet.best.rating}`
        : "Current",
    });
  }

  if (data.tactics?.highest?.rating) {
    tiles.push({
      label: "Puzzles",
      rating: data.tactics.highest.rating,
      sublabel: "Peak",
    });
  }

  return tiles;
}

export function ChessStats() {
  const [tiles, setTiles] = useState<StatTile[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch(STATS_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<ChessStatsResponse>;
      })
      .then((data) => {
        const parsed = buildTiles(data);
        if (parsed.length === 0) {
          setFailed(true);
        } else {
          setTiles(parsed);
        }
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setFailed(true);
      });

    return () => {
      controller.abort();
    };
  }, []);

  if (failed) {
    return null;
  }

  if (!tiles) {
    return (
      <div
        aria-live="polite"
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
      >
        {["Rapid", "Blitz", "Bullet", "Puzzles"].map((label) => (
          <div
            key={label}
            className="border border-zinc-800/80 bg-zinc-950/80 px-3 py-2.5"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
              {label}
            </p>
            <p className="mt-1 font-mono text-sm text-zinc-600">Loading…</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
      {tiles.map((tile) => (
        <div
          key={tile.label}
          className="border border-zinc-800 bg-zinc-950/90 px-3 py-2.5"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
            {tile.label}
          </p>
          <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-zinc-50">
            {tile.rating}
          </p>
          <p className="mt-0.5 font-mono text-[10px] tabular-nums text-signal/80">
            {tile.sublabel}
          </p>
        </div>
      ))}
    </div>
  );
}
