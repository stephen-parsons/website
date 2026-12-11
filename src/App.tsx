import { useCallback, useEffect, useRef, useState } from "react";
import fullpage from "fullpage.js";
import "fullpage.js/dist/fullpage.min.css";
import { MotionConfig } from "framer-motion";
import { Header } from "@/components/Header";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { PersonalSection } from "@/components/sections/PersonalSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SECTIONS, type SectionNavItem } from "@/data/portfolio";

const ANCHORS = SECTIONS.map((s) => s.id);
const TOOLTIPS = SECTIONS.map((s) => s.label);

interface FullpageInstance {
  moveTo: (section: string | number) => void;
  destroy: (type?: "all") => void;
}

export default function App() {
  const [activeSection, setActiveSection] =
    useState<SectionNavItem["id"]>("about");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const fullpageApiRef = useRef<FullpageInstance | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const instance = new (fullpage as unknown as new (
      el: HTMLElement,
      options: Record<string, unknown>,
    ) => FullpageInstance)(container, {
      licenseKey: "gplv3-license",
      credits: { enabled: false },
      anchors: ANCHORS,
      navigation: true,
      navigationPosition: "right",
      navigationTooltips: TOOLTIPS,
      scrollingSpeed: 650,
      responsiveWidth: 900,
      afterLoad: (
        _origin: unknown,
        destination: { anchor?: SectionNavItem["id"] },
      ) => {
        if (destination?.anchor) {
          setActiveSection(destination.anchor);
        }
      },
    });

    fullpageApiRef.current = instance;

    return () => {
      instance.destroy("all");
      fullpageApiRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((anchor: SectionNavItem["id"]) => {
    setActiveSection(anchor);
    if (fullpageApiRef.current) {
      fullpageApiRef.current.moveTo(anchor);
    } else {
      const el = document.querySelector(`[data-anchor="${anchor}"]`);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleExploreNext = useCallback(() => {
    handleNavigate("experience");
  }, [handleNavigate]);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-signal focus:bg-zinc-950 focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-zinc-50"
      >
        Skip to content
      </a>

      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      <main id="main-content">
        <div ref={containerRef} id="fullpage">
          <div className="section" data-anchor="about">
            <AboutSection
              isActive={activeSection === "about"}
              onExploreNext={handleExploreNext}
            />
          </div>
          <div className="section" data-anchor="experience">
            <ExperienceSection isActive={activeSection === "experience"} />
          </div>
          <div className="section" data-anchor="projects">
            <ProjectsSection isActive={activeSection === "projects"} />
          </div>
          <div className="section" data-anchor="personal">
            <PersonalSection isActive={activeSection === "personal"} />
          </div>
        </div>
      </main>
    </MotionConfig>
  );
}
