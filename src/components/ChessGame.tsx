import { useEffect, useState } from "react";

interface ChessGameProps {
  id: string;
  caption?: string;
}

export function ChessGame({ id, caption }: ChessGameProps) {
  const [frameHeight, setFrameHeight] = useState<number>(360);
  const [status, setStatus] = useState<"loading" | "ready" | "hidden">(
    "loading",
  );

  useEffect(() => {
    setStatus("loading");

    function handleMessage(event: MessageEvent) {
      const data = event.data as
        | { id?: string; frameHeight?: number }
        | undefined;
      if (data && data.id === id && typeof data.frameHeight === "number") {
        setFrameHeight(Math.min(data.frameHeight + 37, 460));
        setStatus("ready");
      }
    }

    window.addEventListener("message", handleMessage);

    const timeoutId = window.setTimeout(() => {
      setStatus((prev) => (prev === "ready" ? "ready" : "hidden"));
    }, 4000);

    return () => {
      window.removeEventListener("message", handleMessage);
      window.clearTimeout(timeoutId);
    };
  }, [id]);

  if (status === "hidden") {
    return null;
  }

  return (
    <div
      className={
        status === "ready"
          ? "flex flex-col gap-3"
          : "pointer-events-none h-0 overflow-hidden opacity-0"
      }
      aria-hidden={status !== "ready"}
    >
      {caption ? (
        <p className="font-mono text-xs leading-relaxed text-zinc-400">
          {caption}
        </p>
      ) : null}
      <div className="overflow-hidden border border-zinc-800 bg-zinc-950">
        <iframe
          id={id}
          title="Chess.com puzzle from Parsons vs Bambou (2024)"
          style={{ width: "100%", height: `${frameHeight}px`, border: "none" }}
          src={`https://www.chess.com/emboard?id=${id}`}
        />
      </div>
    </div>
  );
}
