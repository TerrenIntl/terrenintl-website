"use client";

import { useEffect, useRef } from "react";

/**
 * CSS 3D spatial gallery.
 *
 * Replaces the previous Three.js/WebGL implementation, which caused
 * repeated failures in this project: an SSR crash, ~31s dev compiles,
 * a Suspense loading bug, and finally a ChunkLoadError from the 26MB
 * three.module chunk. Per the project brief's own guidance, WebGL is
 * only worth it for a clear visual benefit — CSS 3D transforms give
 * genuine perspective depth here with zero dependencies, instant
 * compile, and no chunk that can fail to load.
 *
 * Panels sit on a cylinder in real 3D space (rotateY + translateZ
 * under a perspective parent). One rAF loop drives auto-rotation,
 * drag momentum and scroll-linked depth.
 */

const PANELS = [
  { url: "/images/portfolio/jawad-exterior-1.jpg", label: "Jawad Residence", y: -10 },
  { url: "/images/residential-suite.png", label: "Residential Suite", y: 22 },
  { url: "/images/portfolio/dxb-majlis-1.jpg", label: "DXB Majlis", y: -26 },
  { url: "/images/portfolio/villa74-exterior-1.jpg", label: "Villa 74", y: 18 },
  { url: "/images/wet-area.png", label: "Wet Areas & Storage", y: -20 },
  { url: "/images/portfolio/abdulrahman-exterior-1.jpg", label: "Abdul Rahman Residence", y: 24 },
  { url: "/images/portfolio/ahad-exterior.jpg", label: "Ahad Residence", y: -14 },
  { url: "/images/portfolio/farooq-exterior-1.jpg", label: "Farooq Residence", y: 20 },
  { url: "/images/portfolio/jawad-interior-1.jpg", label: "Jawad Interior", y: -8 },
];

const RADIUS = 620;

const AR_LABELS: Record<string, string> = {
  "/images/portfolio/jawad-exterior-1.jpg": "\u0641\u064a\u0644\u0627 \u062c\u0648\u0627\u062f",
  "/images/residential-suite.png": "\u062c\u0646\u0627\u062d \u0633\u0643\u0646\u064a",
  "/images/portfolio/dxb-majlis-1.jpg": "\u0645\u062c\u0644\u0633 \u062f\u0628\u064a",
  "/images/portfolio/villa74-exterior-1.jpg": "\u0641\u064a\u0644\u0627 \u0662\u0664",
  "/images/wet-area.png": "\u0627\u0644\u0645\u0646\u0627\u0637\u0642 \u0627\u0644\u0631\u0637\u0628\u0629 \u0648\u0627\u0644\u062a\u062e\u0632\u064a\u0646",
  "/images/portfolio/abdulrahman-exterior-1.jpg": "\u0641\u064a\u0644\u0627 \u0639\u0628\u062f \u0627\u0644\u0631\u062d\u0645\u0646",
  "/images/portfolio/ahad-exterior.jpg": "\u0641\u064a\u0644\u0627 \u0623\u062d\u062f",
  "/images/portfolio/farooq-exterior-1.jpg": "\u0641\u064a\u0644\u0627 \u0641\u0627\u0631\u0648\u0642",
  "/images/portfolio/jawad-interior-1.jpg": "\u062f\u0627\u062e\u0644\u064a\u0629 \u062c\u0648\u0627\u062f",
};

export default function InteriorsGallery3D({ lang = "en" }: { lang?: "en" | "ar" } = {}) {
  const worldRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const world = worldRef.current;
    const stage = stageRef.current;
    if (!world || !stage) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rotation = 0;
    let velocity = 0;
    let dragging = false;
    let lastX = 0;
    let depth = 0;
    let targetDepth = 0;
    let raf = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      stage.classList.add("is-dragging");
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const delta = e.clientX - lastX;
      lastX = e.clientX;
      velocity = delta * 0.12;
      rotation += velocity;
    };
    const onUp = () => {
      dragging = false;
      stage.classList.remove("is-dragging");
    };

    stage.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    // Scroll-linked depth: the cylinder advances toward the viewer as
    // the section passes through the viewport.
    const onScroll = () => {
      if (reduceMotion) return;
      const section = document.querySelector(".cine-gallery-wrap");
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (rect.height + vh)));
      targetDepth = progress * 150;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const tick = () => {
      if (!dragging) {
        rotation += reduceMotion ? 0 : 0.06 + velocity;
        velocity *= 0.94;
        if (Math.abs(velocity) < 0.001) velocity = 0;
      }
      depth += (targetDepth - depth) * 0.06;
      world.style.transform = `translateZ(${depth}px) rotateY(${rotation}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={stageRef} className="css3d-stage">
      <div ref={worldRef} className="css3d-world">
        {PANELS.map((panel, i) => {
          const angle = (360 / PANELS.length) * i;
          const label = lang === "ar" ? AR_LABELS[panel.url] ?? panel.label : panel.label;
          return (
            <figure
              key={panel.url}
              className="css3d-panel"
              style={{
                transform: `rotateY(${angle}deg) translateZ(${RADIUS}px) translateY(${panel.y}px)`,
              }}
            >
              <img src={panel.url} alt={label} loading="lazy" />
              <figcaption>{label}</figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
