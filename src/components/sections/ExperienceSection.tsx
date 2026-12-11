import { useState } from "react";
import { motion } from "framer-motion";
import { EXPERIENCES } from "@/data/portfolio";

interface ExperienceSectionProps {
  isActive: boolean;
}

export function ExperienceSection({ isActive }: ExperienceSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(EXPERIENCES[0].id);

  return (
    <section
      aria-labelledby="experience-heading"
      className="relative flex min-h-screen w-full items-center border-t border-zinc-900 bg-zinc-950 px-4 pb-12 pt-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 10 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-zinc-800 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-signal">
                Experience
              </p>
              <h2
                id="experience-heading"
                className="text-balance text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
              >
                Engineering Track Record
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter experience by company"
              className="flex border border-zinc-800 bg-zinc-900/50 p-1"
            >
              {EXPERIENCES.map((exp) => {
                const isSelected = selectedId === exp.id;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(exp.id)}
                    className={`px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
                      isSelected
                        ? "bg-zinc-100 font-semibold text-zinc-950"
                        : "text-zinc-400 hover:text-zinc-100"
                    }`}
                  >
                    {exp.company}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {EXPERIENCES.map((exp, idx) => {
              const isHighlighted = selectedId === exp.id;
              return (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={
                    isActive ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 10 }
                  }
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => setSelectedId(exp.id)}
                  className={`relative border p-6 transition-colors duration-200 sm:p-7 ${
                    isHighlighted
                      ? "border-signal/60 bg-zinc-900/80"
                      : "border-zinc-800/90 bg-zinc-950/80 hover:border-zinc-700"
                  }`}
                >
                  <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-zinc-800/80 pb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-zinc-50">
                        {exp.role}
                      </h3>
                      <p className="mt-1 font-mono text-sm text-signal">
                        {exp.company}
                      </p>
                    </div>
                    <span className="border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-xs tabular-nums text-zinc-300">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-3 text-sm leading-relaxed text-zinc-300">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
