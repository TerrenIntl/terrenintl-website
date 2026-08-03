"use client";

import { useEffect } from "react";
import gsap from "gsap";

/**
 * Reads the curtain panel's actual computed animation-delay and
 * animation-duration directly from the browser (not a hardcoded guess),
 * and returns the exact millisecond moment the curtain finishes.
 * This is the single source of truth — if the curtain's CSS timing ever
 * changes, this automatically stays in sync with zero manual updates.
 */
function getCurtainFinishTime(panel: HTMLElement): number {
  const cs = getComputedStyle(panel);

  const parseFirstTime = (value: string): number => {
    const first = (value || "0s").split(",")[0].trim();
    const num = parseFloat(first);
    if (Number.isNaN(num)) return 0;
    return first.endsWith("ms") ? num : num * 1000;
  };

  const delay = parseFirstTime(cs.animationDelay);
  const duration = parseFirstTime(cs.animationDuration);
  return delay + duration;
}

export default function HeroAnimation() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(
        [".hero-anim-eyebrow", ".hero-anim-line-inner", ".hero-anim-cta"],
        { opacity: 1, x: 0, clipPath: "inset(0 0% 0 0)" }
      );
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, paused: true });

      tl.fromTo(
        ".hero-anim-eyebrow",
        { opacity: 0, x: -30, clipPath: "inset(0 100% 0 0)" },
        { opacity: 1, x: 0, clipPath: "inset(0 0% 0 0)", duration: 0.7 }
      )
        .fromTo(
          ".hero-anim-line-inner",
          { x: -60, clipPath: "inset(0 100% 0 0)" },
          { x: 0, clipPath: "inset(0 0% 0 0)", duration: 0.95, stagger: 0.14 },
          "-=0.4"
        )
        .fromTo(
          ".hero-anim-cta",
          { opacity: 0, x: -30 },
          { opacity: 1, x: 0, duration: 0.7 },
          "-=0.45"
        );

      const panel = document.querySelector<HTMLElement>(".luxury-loader-right");
      const finishMs = panel ? getCurtainFinishTime(panel) : 0;

      const timer = setTimeout(() => tl.play(), Math.max(0, finishMs));

      return () => clearTimeout(timer);
    });

    return () => ctx.revert();
  }, []);

  return null;
}
