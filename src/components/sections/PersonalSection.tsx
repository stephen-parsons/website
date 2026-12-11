import { motion } from "framer-motion";
import { ChessGame } from "@/components/ChessGame";
import { ChessStats } from "@/components/ChessStats";
import { MusicPlayer } from "@/components/MusicPlayer";
import { PERSONAL } from "@/data/portfolio";

interface PersonalSectionProps {
  isActive: boolean;
}

export function PersonalSection({ isActive }: PersonalSectionProps) {
  return (
    <section
      aria-labelledby="personal-heading"
      className="relative flex min-h-screen w-full items-center border-t border-zinc-900 bg-zinc-950 px-4 pb-12 pt-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 10 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-8 border-b border-zinc-800 pb-6">
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-signal">
              Personal
            </p>
            <h2
              id="personal-heading"
              className="text-balance text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
            >
              Chess &amp; Music
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Chess Column */}
            <article className="flex flex-col gap-4 border border-zinc-800 bg-zinc-900/40 p-5 sm:p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-mono text-sm font-semibold uppercase tracking-[0.16em] text-zinc-100">
                  Tournament Chess
                </h3>
                <div className="flex items-center gap-2.5">
                  <a
                    href={PERSONAL.chess.chessComUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Stephen Parsons on Chess.com"
                    className="flex h-8 w-8 items-center justify-center border border-zinc-700 bg-zinc-950 transition-colors duration-200 hover:border-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                  >
                    <img
                      src={PERSONAL.chess.chessComIcon}
                      alt=""
                      width={20}
                      height={20}
                      loading="lazy"
                      aria-hidden="true"
                      className="h-5 w-5 object-contain"
                    />
                  </a>
                  <a
                    href={PERSONAL.chess.lichessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Stephen Parsons on Lichess"
                    className="flex h-8 w-8 items-center justify-center border border-zinc-700 bg-zinc-950 transition-colors duration-200 hover:border-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                  >
                    <img
                      src={PERSONAL.chess.lichessIcon}
                      alt=""
                      width={20}
                      height={20}
                      loading="lazy"
                      aria-hidden="true"
                      className="h-5 w-5 object-contain"
                    />
                  </a>
                  <a
                    href={PERSONAL.chess.uscfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Stephen Parsons USCF rating profile"
                    className="flex h-8 items-center justify-center border border-zinc-700 bg-zinc-950 px-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-200 transition-colors duration-200 hover:border-signal hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                  >
                    USCF
                  </a>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-zinc-300">
                {PERSONAL.chess.bio}
              </p>

              <ChessStats />

              <ChessGame
                id={PERSONAL.chess.gameId}
                caption={PERSONAL.chess.puzzleNote}
              />
            </article>

            {/* Music Column */}
            <article className="flex flex-col justify-between gap-5 border border-zinc-800 bg-zinc-900/40 p-5 sm:p-6 lg:col-span-5">
              <div className="flex flex-col gap-4">
                <h3 className="font-mono text-sm font-semibold uppercase tracking-[0.16em] text-zinc-100">
                  Bay Area Music
                </h3>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {PERSONAL.music.bio}
                </p>
                <p className="font-mono text-xs text-signal">
                  {PERSONAL.music.cta}
                </p>
                <MusicPlayer />
              </div>

              <div className="border-t border-zinc-800/80 pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                San Francisco, CA — Bottom of the Hill &amp; The Kilowatt
              </div>
            </article>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
