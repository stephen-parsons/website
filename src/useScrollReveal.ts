import { useEffect, useRef, useState } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

interface UseScrollRevealOptions {
  /** Ratio at which the element is considered entering the viewport. */
  enterThreshold?: number;
  /** Ratio at/below which the element is considered leaving (hysteresis). */
  leaveThreshold?: number;
  enabled?: boolean;
}

/**
 * Observes an element and toggles `visible` via rAF-coalesced updates.
 * Enter/leave thresholds differ so borderline intersections don't flicker.
 */
export function useScrollReveal({
  enterThreshold = 0.2,
  leaveThreshold = 0.05,
  enabled = true,
}: UseScrollRevealOptions = {}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(() => prefersReducedMotion());
  const visibleRef = useRef(visible);
  const pendingRef = useRef<boolean | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      visibleRef.current = true;
      setVisible(true);
      return;
    }

    const flush = () => {
      rafRef.current = null;
      if (pendingRef.current === null) return;
      const next = pendingRef.current;
      pendingRef.current = null;
      if (next === visibleRef.current) return;
      visibleRef.current = next;
      setVisible(next);
    };

    const schedule = (next: boolean) => {
      pendingRef.current = next;
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(flush);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const ratio = entry.intersectionRatio;
          if (!visibleRef.current && ratio >= enterThreshold) {
            schedule(true);
          } else if (visibleRef.current && ratio <= leaveThreshold) {
            schedule(false);
          }
        }
      },
      {
        threshold: [
          0,
          leaveThreshold,
          enterThreshold,
          Math.min(1, enterThreshold + 0.1),
          1,
        ],
      },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [enterThreshold, leaveThreshold, enabled]);

  return { ref, visible };
}
