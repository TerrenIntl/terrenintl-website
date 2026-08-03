"use client";

import { useEffect } from "react";

export default function HeroInteractions() {
  useEffect(() => {
    const bg =
      document.getElementById("hero-parallax-bg") ||
      document.getElementById("hero-parallax-bg-ar");
    const tiltEl =
      document.getElementById("hero-tilt-content") ||
      document.getElementById("hero-tilt-content-ar");

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    let ticking = false;
    const updateParallax = () => {
      if (bg) {
        const y = window.scrollY;
        if (y < window.innerHeight * 1.3) {
          bg.style.transform = `translateY(${Math.min(y * 0.16, 140)}px)`;
        }
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    };

    if (bg) {
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const heroSection = tiltEl ? tiltEl.closest("section") : null;
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

    const onMouseMove = (e: MouseEvent) => {
      if (!tiltEl || !heroSection) return;
      const rect = heroSection.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      tiltEl.style.transform = `perspective(1200px) rotateY(${x * 0.8}deg) rotateX(${-y * 0.8}deg)`;
    };
    const onMouseLeave = () => {
      if (!tiltEl) return;
      tiltEl.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg)";
    };

    if (tiltEl && heroSection && hasFinePointer) {
      heroSection.addEventListener("mousemove", onMouseMove);
      heroSection.addEventListener("mouseleave", onMouseLeave);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (heroSection) {
        heroSection.removeEventListener("mousemove", onMouseMove);
        heroSection.removeEventListener("mouseleave", onMouseLeave);
      }
    };
  }, []);

  return null;
}
