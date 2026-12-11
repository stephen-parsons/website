import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText, Mail, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface AboutSectionProps {
  isActive: boolean;
  onExploreNext: () => void;
}

export function AboutSection({ isActive, onExploreNext }: AboutSectionProps) {
  return (
    <section
      aria-labelledby="about-heading"
      className="relative flex min-h-screen w-full items-center bg-arch-grid px-4 pb-12 pt-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 8 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-10 lg:grid-cols-12 lg:items-center"
        >
          {/* Left column: Photo + Quick Contact */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            <div className="relative w-fit">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-2 -top-2 h-4 w-4 border-l-2 border-t-2 border-signal"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -right-2 h-4 w-4 border-b-2 border-r-2 border-signal"
              />
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden border border-zinc-800 bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
              >
                <img
                  src={PROFILE.photo.src}
                  alt={PROFILE.photo.alt}
                  width={224}
                  height={224}
                  fetchPriority="high"
                  className="h-44 w-44 object-cover transition-transform duration-300 group-hover:scale-105 sm:h-56 sm:w-56"
                />
              </a>
            </div>

            <div className="border border-zinc-800/90 bg-zinc-950/90 p-4">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                Contact
              </p>
              <div className="flex flex-col gap-2.5 text-sm">
                <a
                  href={PROFILE.contact.emailHref}
                  className="group flex items-center gap-2.5 text-zinc-200 transition-colors duration-200 hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                >
                  <Mail
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-zinc-500 transition-colors duration-200 group-hover:text-signal"
                  />
                  <span className="truncate font-mono text-xs sm:text-sm">
                    {PROFILE.contact.email}
                  </span>
                </a>
                <a
                  href={PROFILE.contact.phoneHref}
                  className="group flex items-center gap-2.5 text-zinc-200 transition-colors duration-200 hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                >
                  <Phone
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-zinc-500 transition-colors duration-200 group-hover:text-signal"
                  />
                  <span className="font-mono text-xs tabular-nums sm:text-sm">
                    {PROFILE.contact.phoneDisplay}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Hero + Bio + Skills */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-signal">
                About &amp; Contact
              </p>
              <h1
                id="about-heading"
                className="text-balance text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl"
              >
                {PROFILE.greeting}
              </h1>
              <p className="mt-3 text-lg text-zinc-300 sm:text-xl">
                {PROFILE.subtitle}
              </p>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {PROFILE.bio}
            </p>

            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                Core Technologies
              </p>
              <ul className="flex flex-wrap gap-2">
                {PROFILE.skills.map((skill) => (
                  <li
                    key={skill}
                    className="border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 font-mono text-xs text-zinc-200"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-zinc-100 bg-zinc-100 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-zinc-950 transition-colors duration-200 hover:border-signal hover:bg-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
              >
                <FileText aria-hidden="true" className="h-4 w-4" />
                View Resume
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={onExploreNext}
                className="inline-flex items-center gap-2 border border-zinc-700 bg-zinc-950 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-zinc-200 transition-colors duration-200 hover:border-signal hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
              >
                Experience
                <ArrowDown aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
