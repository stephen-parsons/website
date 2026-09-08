import { css, cx } from "@emotion/css";
import { ReactNode, useEffect, useState } from "react";
import { useScrollReveal } from "./useScrollReveal";

export type RevealVariant = "fade" | "slideUp" | "slideLeft" | "slideRight";

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  threshold?: number;
  className?: string;
  /** When true, animate in on mount without waiting for scroll. */
  immediate?: boolean;
}

const hiddenByVariant: Record<RevealVariant, string> = {
  fade: css`
    opacity: 0;
  `,
  slideUp: css`
    opacity: 0;
    transform: translateY(40px);
  `,
  slideLeft: css`
    opacity: 0;
    transform: translateX(-48px);
  `,
  slideRight: css`
    opacity: 0;
    transform: translateX(48px);
  `,
};

const shown = css`
  opacity: 1;
  transform: translate(0, 0);
`;

const base = css`
  will-change: opacity, transform;
  transition:
    opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);

  @media (prefers-reduced-motion: reduce) {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
`;

/** Observed shell — never transformed, so IO bounds stay stable. */
const shell = css`
  display: block;
`;

export default function Reveal({
  children,
  variant = "slideUp",
  delayMs = 0,
  threshold = 0.2,
  className,
  immediate = false,
}: RevealProps) {
  const { ref, visible: scrollVisible } = useScrollReveal({
    enterThreshold: threshold,
    leaveThreshold: Math.min(0.05, threshold / 4),
    enabled: !immediate,
  });
  const [mountVisible, setMountVisible] = useState(() => {
    if (!immediate) return false;
    return (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  });

  useEffect(() => {
    if (!immediate || mountVisible) return;

    let rafId = 0;
    const start = () => {
      rafId = requestAnimationFrame(() => setMountVisible(true));
    };

    if (delayMs > 0) {
      const timer = window.setTimeout(start, delayMs);
      return () => {
        window.clearTimeout(timer);
        cancelAnimationFrame(rafId);
      };
    }

    start();
    return () => cancelAnimationFrame(rafId);
  }, [immediate, delayMs, mountVisible]);

  const visible = immediate ? mountVisible : scrollVisible;

  return (
    <div ref={ref} className={cx(shell, className)}>
      <div
        className={cx(base, visible ? shown : hiddenByVariant[variant])}
        style={
          !immediate && delayMs
            ? { transitionDelay: visible ? `${delayMs}ms` : "0ms" }
            : undefined
        }
      >
        {children}
      </div>
    </div>
  );
}
