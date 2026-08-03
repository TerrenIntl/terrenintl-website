"use client";

import { useEffect } from "react";

export default function MagneticButtons() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    // Only on devices with a real pointer — skip touch.
    if (!window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const cleanups: Array<() => void> = [];

    function attachMagnetic(el: HTMLElement, strength: number, maxPx: number) {
      const onMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        const x = Math.max(-maxPx, Math.min(maxPx, relX * strength));
        const y = Math.max(-maxPx, Math.min(maxPx, relY * strength));
        el.style.transform = `translate(${x}px, ${y}px)`;
      };
      const onLeave = () => {
        el.style.transform = "translate(0, 0)";
      };

      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      });
    }

    // General CTA buttons — larger, more noticeable pull.
    document
      .querySelectorAll<HTMLElement>(".cta-btn")
      .forEach((btn) => attachMagnetic(btn, 0.35, 22));

    // Engineering "Open" card badges — deliberately restrained,
    // max ~8px displacement per spec.
    document
      .querySelectorAll<HTMLElement>(".magnetic-open")
      .forEach((el) => attachMagnetic(el, 0.25, 8));

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
