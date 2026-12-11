import { PROFILE, SECTIONS, type SectionNavItem } from "@/data/portfolio";

interface HeaderProps {
  activeSection: SectionNavItem["id"];
  onNavigate: (anchor: SectionNavItem["id"]) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-800/90 bg-zinc-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("about");
          }}
          aria-label="Stephen Parsons — Back to top"
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
        >
          <span
            translate="no"
            className="flex h-9 w-9 items-center justify-center border border-zinc-700 bg-zinc-100 font-mono text-sm font-semibold tracking-tight text-zinc-950 transition-transform duration-200 group-hover:scale-105"
          >
            {PROFILE.initials}
          </span>
          <span className="hidden font-mono text-xs uppercase tracking-[0.18em] text-zinc-400 transition-colors duration-200 group-hover:text-zinc-100 sm:inline">
            stephenparsons.dev
          </span>
        </a>

        <nav aria-label="Primary sections" className="hidden items-center gap-1 md:flex">
          {SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(section.id);
                }}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
                  isActive
                    ? "text-zinc-50"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {section.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-0 h-[2px] bg-signal"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Stephen Parsons on LinkedIn"
            className="flex h-9 w-9 items-center justify-center border border-zinc-800 bg-zinc-900/70 transition-colors duration-200 hover:border-signal/60 hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
          >
            <img
              src="/linked-in-white.png"
              alt=""
              width={18}
              height={18}
              aria-hidden="true"
              className="h-[18px] w-[18px] object-contain"
            />
          </a>
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Stephen Parsons on GitHub"
            className="flex h-9 w-9 items-center justify-center border border-zinc-800 bg-zinc-900/70 transition-colors duration-200 hover:border-signal/60 hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
          >
            <img
              src="/github-mark-white.png"
              alt=""
              width={18}
              height={18}
              aria-hidden="true"
              className="h-[18px] w-[18px] object-contain"
            />
          </a>
        </div>
      </div>
    </header>
  );
}
