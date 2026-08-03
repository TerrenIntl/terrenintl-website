"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * SIGNATURE MOMENT 1 — Hero Portal Entrance
 *
 * A tall wrapper (cine-hero-wrap) creates scroll distance. Inside it,
 * a CSS `position: sticky` stage stays pinned to the viewport while
 * the visitor scrolls through that distance. One GSAP timeline, tied
 * to scroll progress via ScrollTrigger's scrub, drives every layer
 * at its own rate — this is the depth system section 13 of the brief
 * describes, expressed as actual multipliers below rather than a
 * flat "everything moves together" animation.
 *
 * Mouse parallax (section 14) is layered on top of the same elements
 * using plain transform offsets, additive with the scroll-driven
 * GSAP values via separate x/y vs scale properties so the two never
 * overwrite each other.
 */
export default function CinematicHeroPortal({
  label = "Interior Design & Fit-Out",
  heading = "Spaces planned with intention.",
  support = "A space rarely turns out the way you imagined it \u2014 unless someone maps every layout, material and light source before construction starts.",
  imageAlt = "Terren interior design",
}: {
  label?: string;
  heading?: string;
  support?: string;
  imageAlt?: string;
} = {}) {
  const wrapRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const frameLeftRef = useRef<HTMLDivElement>(null);
  const frameRightRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const supportRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      // Show final, settled state immediately — no scroll-driven motion.
      gsap.set([imageRef.current, frameRef.current], { scale: 1 });
      gsap.set([frameLeftRef.current, frameRightRef.current], { x: 0 });
      gsap.set(supportRef.current, { opacity: 1 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      // Depth 3 — main room image: scale 0.6 multiplier equivalent
      tl.fromTo(
        imageRef.current,
        { scale: 0.88, y: 40 },
        { scale: 1.04, y: -20, ease: "none" },
        0
      );

      // Depth 5 — architectural frame expands, fastest-growing element
      tl.fromTo(
        frameRef.current,
        { scale: 0.92 },
        { scale: 1.15, ease: "none" },
        0
      );

      // Foreground walls separate outward — "doors opening" per section 10
      tl.fromTo(
        frameLeftRef.current,
        { xPercent: 0 },
        { xPercent: -100, ease: "none" },
        0
      );
      tl.fromTo(
        frameRightRef.current,
        { xPercent: 0 },
        { xPercent: 100, ease: "none" },
        0
      );

      // Depth 6 — typography: highest movement multiplier, exits first
      tl.fromTo(
        headingRef.current,
        { y: 0 },
        { y: -80, ease: "none" },
        0
      );
      tl.fromTo(
        [labelRef.current, supportRef.current],
        { opacity: 1 },
        { opacity: 0, ease: "none" },
        0
      );
    }, wrapRef);

    // Pointer parallax — desktop only, additive on top of the scroll
    // timeline via a separate transform channel (background-position
    // style offset applied through CSS variables, not GSAP's own x/y,
    // so the two systems never fight over the same property).
    let cleanupPointer: (() => void) | undefined;
    if (window.matchMedia("(pointer: fine)").matches) {
      const stage = wrapRef.current?.querySelector<HTMLElement>(".cine-hero-stage");
      const onMove = (e: MouseEvent) => {
        if (!stage) return;
        const mx = e.clientX / window.innerWidth - 0.5;
        const my = e.clientY / window.innerHeight - 0.5;
        stage.style.setProperty("--mx", String(mx));
        stage.style.setProperty("--my", String(my));
      };
      window.addEventListener("mousemove", onMove);
      cleanupPointer = () => window.removeEventListener("mousemove", onMove);
    }

    return () => {
      ctx.revert();
      cleanupPointer?.();
    };
  }, []);

  return (
    <section ref={wrapRef} className="cine-hero-wrap">
      <div className="cine-hero-stage">
        <div className="cine-ambient-bg" />

        <div ref={frameLeftRef} className="cine-plane cine-plane-left" />
        <div ref={frameRightRef} className="cine-plane cine-plane-right" />

        <div ref={frameRef} className="cine-portal-frame">
          <img
            ref={imageRef}
            src="/images/interior-hero.png"
            alt={imageAlt}
            className="cine-hero-image"
          />
          <div className="cine-image-vignette" />
        </div>

        <div className="cine-typo-layer">
          <p ref={labelRef} className="cine-label">{label}</p>
          <h1 ref={headingRef} className="cine-heading">{heading}</h1>
          <p ref={supportRef} className="cine-support">{support}</p>
        </div>

        <div className="cine-scroll-hint" aria-hidden="true">
          <span className="cine-scroll-line" />
        </div>
      </div>
    </section>
  );
}
