import { motion } from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

interface ProjectsSectionProps {
  isActive: boolean;
}

export function ProjectsSection({ isActive }: ProjectsSectionProps) {
  return (
    <section
      aria-labelledby="projects-heading"
      className="relative flex min-h-screen w-full items-center border-t border-zinc-900 bg-arch-grid px-4 pb-12 pt-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 10 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-8 border-b border-zinc-800 pb-6">
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-signal">
              Projects
            </p>
            <h2
              id="projects-heading"
              className="text-balance text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
            >
              Selected Builds
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {PROJECTS.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                animate={
                  isActive ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 10 }
                }
                transition={{
                  duration: 0.45,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col justify-between border border-zinc-800 bg-zinc-950/90 p-6 transition-colors duration-200 hover:border-signal/60 sm:p-7"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-signal">
                      Featured Project
                    </span>
                    <span
                      translate="no"
                      className="font-mono text-xs text-zinc-500"
                    >
                      stephenparsons.dev{project.livePath}
                    </span>
                  </div>

                  <h3
                    translate="no"
                    className="text-2xl font-bold tracking-tight text-zinc-50"
                  >
                    {project.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-zinc-300">
                    {project.tagline}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 bg-signal"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-zinc-800/80 pt-5">
                  <a
                    href={project.livePath}
                    className="inline-flex items-center gap-2 border border-zinc-100 bg-zinc-100 px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-zinc-950 transition-colors duration-200 hover:border-signal hover:bg-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                  >
                    Open {project.name}
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-zinc-700 bg-zinc-900/60 px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] text-zinc-200 transition-colors duration-200 hover:border-signal hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                  >
                    <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
