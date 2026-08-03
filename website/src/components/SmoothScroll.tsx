"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      touchMultiplier: 1.1,
    });

    lenis.on("scroll", ScrollTrigger.update);

    // Exposed so HashScroll can scroll through Lenis rather than
    // calling window.scrollTo, which Lenis would immediately override.
    (window as unknown as { __lenis?: unknown }).__lenis = lenis;

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      delete (window as unknown as { __lenis?: unknown }).__lenis;
      lenis.destroy();
      gsap.ticker.remove(() => {});
    };
  }, []);

  return null;
}
