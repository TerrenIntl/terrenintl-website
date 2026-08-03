"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollReveals() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    // Safety net: only used if GSAP setup itself throws below (a genuine
    // crash). This must NEVER fire on a blind timer — doing so previously
    // caused a real bug where it would race against normal scrolling and
    // snap mid-animation elements straight to their end state, wiping out
    // the intended slide and looking like a flat "pop" on first scroll.
    const forceReveal = () => {
      document.querySelectorAll<HTMLElement>(
        ".gsap-heading-eyebrow, .gsap-heading-title, .gsap-heading-sub, .gsap-reveal-left, .gsap-reveal-right, .gsap-reveal, .gsap-reveal-stagger > *"
      ).forEach((el) => {
        el.style.clipPath = "inset(0 0% 0 0)";
        el.style.opacity = "1";
        el.style.transform = "none";
        el.style.filter = "none";
      });
    };

    let ctx: gsap.Context | null = null;

    try {
      ctx = gsap.context(() => {
        // ---------- Section eyebrow + heading + sub: typewriter reveal ----------
        try {
          const headingGroups = gsap.utils.toArray<HTMLElement>(".gsap-heading-group");

          headingGroups.forEach((group) => {
            const eyebrow = group.querySelector<HTMLElement>(".gsap-heading-eyebrow");
            const heading = group.querySelector<HTMLElement>(".gsap-heading-title");
            const sub = group.querySelector<HTMLElement>(".gsap-heading-sub");

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: group,
                start: "top 80%",
                toggleActions: "play reverse play reverse",
              },
            });

            if (eyebrow) {
              tl.fromTo(
                eyebrow,
                { opacity: 0, x: -30 },
                { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }
              );
            }
            if (heading) {
              tl.fromTo(
                heading,
                { opacity: 0, x: -60, clipPath: "inset(0 100% 0 0)" },
                {
                  opacity: 1,
                  x: 0,
                  clipPath: "inset(0 0% 0 0)",
                  duration: 1,
                  ease: "power3.out",
                },
                "-=0.45"
              );
            }
            if (sub) {
              tl.fromTo(
                sub,
                { opacity: 0, x: -50 },
                { opacity: 1, x: 0, duration: 0.85, ease: "power3.out" },
                "-=0.6"
              );
            }
          });
        } catch (err) {
          console.error("ScrollReveals: heading group setup failed", err);
        }

        // ---------- Survey services cards: exact-spec reveal ----------
        // opacity 0→1, translateY 30px→0, scale 0.98→1, 80ms stagger,
        // cubic-bezier(0.16,1,0.3,1). No blur. clearProps guarantees the
        // element ends at filter:none/transform:none/opacity:1 with no
        // leftover inline style that could leave it stuck.
        try {
          const surveyGroups = gsap.utils.toArray<HTMLElement>(".gsap-survey-cards");

          surveyGroups.forEach((group) => {
            const cards = group.children;
            gsap.fromTo(
              cards,
              { opacity: 0, y: 30, scale: 0.98 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.7,
                ease: "cubic-bezier(0.16, 1, 0.3, 1)",
                stagger: 0.08,
                clearProps: "transform,filter",
                scrollTrigger: {
                  trigger: group,
                  start: "top 85%",
                  toggleActions: "play reverse play reverse",
                },
              }
            );
          });
        } catch (err) {
          console.error("ScrollReveals: survey cards setup failed", err);
        }

        // ---------- Card grids: sequential drag-in from left ----------
        try {
          const cardGroups = gsap.utils.toArray<HTMLElement>(".gsap-reveal-stagger");

          cardGroups.forEach((group) => {
            const items = group.children;
            gsap.fromTo(
              items,
              { opacity: 0, x: -90, filter: "blur(5px)" },
              {
                opacity: 1,
                x: 0,
                filter: "blur(0px)",
                duration: 0.95,
                ease: "power3.out",
                stagger: 0.18,
                scrollTrigger: {
                  trigger: group,
                  start: "top 85%",
                  toggleActions: "play reverse play reverse",
                },
              }
            );
          });
        } catch (err) {
          console.error("ScrollReveals: card stagger setup failed", err);
        }

        // ---------- Individual left / right drag-ins (e.g. Contact split) ----------
        try {
          const revealLeft = gsap.utils.toArray<HTMLElement>(".gsap-reveal-left");
          revealLeft.forEach((el) => {
            gsap.fromTo(
              el,
              { opacity: 0, x: -70 },
              {
                opacity: 1,
                x: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: el,
                  start: "top 85%",
                  toggleActions: "play reverse play reverse",
                },
              }
            );
          });

          const revealRight = gsap.utils.toArray<HTMLElement>(".gsap-reveal-right");
          revealRight.forEach((el) => {
            gsap.fromTo(
              el,
              { opacity: 0, x: 70 },
              {
                opacity: 1,
                x: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: el,
                  start: "top 85%",
                  toggleActions: "play reverse play reverse",
                },
              }
            );
          });
        } catch (err) {
          console.error("ScrollReveals: left/right reveal setup failed", err);
        }

        // ---------- Plain section fade-up (fallback for sections without heading groups) ----------
        try {
          const sections = gsap.utils.toArray<HTMLElement>(
            ".gsap-reveal:not(:has(.gsap-heading-group))"
          );

          sections.forEach((section) => {
            gsap.fromTo(
              section,
              { opacity: 0, y: 40 },
              {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: section,
                  start: "top 82%",
                  toggleActions: "play reverse play reverse",
                },
              }
            );
          });
        } catch (err) {
          console.error("ScrollReveals: plain section fade setup failed", err);
        }

        // ---------- Discipline-specific hero field scroll-link (damped) ----------
        try {
          const topoField = document.querySelector<HTMLElement>(".topo-hero-field");
          if (topoField) {
            gsap.to(topoField, {
              y: 32,
              ease: "none",
              scrollTrigger: {
                trigger: topoField.closest("section") || topoField,
                start: "top top",
                end: "bottom top",
                scrub: 1.2,
              },
            });
          }

          const meteoField = document.querySelector<HTMLElement>(".meteo-hero-field");
          if (meteoField) {
            gsap.to(meteoField, {
              x: -36,
              ease: "none",
              scrollTrigger: {
                trigger: meteoField.closest("section") || meteoField,
                start: "top top",
                end: "bottom top",
                scrub: 1.4,
              },
            });
          }

          // Hydrology: flow lines progress slightly further along their
          // path as you scroll (a small extra dash offset push).
          const hydroField = document.querySelector<HTMLElement>(".hydro-hero-field");
          if (hydroField) {
            gsap.to(hydroField, {
              y: 24,
              ease: "none",
              scrollTrigger: {
                trigger: hydroField.closest("section") || hydroField,
                start: "top top",
                end: "bottom top",
                scrub: 1.3,
              },
            });
          }

          // Drone IR: scanner position shifts slightly as the page moves.
          const thermalField = document.querySelector<HTMLElement>(".thermal-hero-field");
          if (thermalField) {
            gsap.to(thermalField, {
              y: 20,
              ease: "none",
              scrollTrigger: {
                trigger: thermalField.closest("section") || thermalField,
                start: "top top",
                end: "bottom top",
                scrub: 1.5,
              },
            });
          }

          // Slope: geological layers shift subtly — smallest movement of
          // the five, matching this page's deliberately heavier feel.
          const slopeField = document.querySelector<HTMLElement>(".slope-hero-field");
          if (slopeField) {
            gsap.to(slopeField, {
              y: 16,
              ease: "none",
              scrollTrigger: {
                trigger: slopeField.closest("section") || slopeField,
                start: "top top",
                end: "bottom top",
                scrub: 1.8,
              },
            });
          }
        } catch (err) {
          console.error("ScrollReveals: hero field scroll-link failed", err);
        }

        // ---------- Project journey: line draws, steps light up ----------
        try {
          const journeyTrack = document.querySelector<HTMLElement>(".cine-journey-track");
          const lineFill = document.querySelector<HTMLElement>(".cine-journey-line-fill");
          const steps = gsap.utils.toArray<HTMLElement>(".cine-journey-step");

          if (journeyTrack && lineFill) {
            gsap.fromTo(
              lineFill,
              { width: "0%" },
              {
                width: "100%",
                ease: "none",
                scrollTrigger: {
                  trigger: journeyTrack,
                  start: "top 75%",
                  end: "bottom 65%",
                  scrub: 0.7,
                },
              }
            );
          }

          // Each step activates as the drawn line passes it.
          steps.forEach((step, i) => {
            ScrollTrigger.create({
              trigger: journeyTrack || step,
              start: `top ${75 - i * 2}%`,
              end: "bottom 65%",
              onUpdate: (self) => {
                const threshold = steps.length > 1 ? i / (steps.length - 1) : 0;
                if (self.progress >= threshold * 0.9) {
                  step.classList.add("is-active");
                } else {
                  step.classList.remove("is-active");
                }
              },
            });
          });
        } catch (err) {
          console.error("ScrollReveals: project journey setup failed", err);
        }

        // ---------- SIGNATURE MOMENT 4: Living Space room entry ----------
        // The frame scales past the viewport edges while the image
        // inside counter-scales slightly slower — that difference is
        // what sells "moving into the room" rather than "zooming a
        // photo". Caption fades as the room takes over.
        try {
          const roomWrap = document.querySelector<HTMLElement>(".cine-room-wrap");
          const roomFrame = document.querySelector<HTMLElement>(".cine-room-frame");
          const roomImage = document.querySelector<HTMLElement>(".cine-room-image");
          const roomCaption = document.querySelector<HTMLElement>(".cine-room-caption");

          if (roomWrap && roomFrame) {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: roomWrap,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            });

            // Frame grows well past the viewport — the room engulfs you.
            tl.fromTo(
              roomFrame,
              { scale: 0.95, borderRadius: "1.25rem" },
              { scale: 2.4, borderRadius: "0rem", ease: "none" },
              0
            );

            if (roomImage) {
              // Counter-motion inside the frame for genuine depth.
              tl.fromTo(
                roomImage,
                { scale: 1.06 },
                { scale: 1, ease: "none" },
                0
              );
            }

            if (roomCaption) {
              tl.fromTo(
                roomCaption,
                { opacity: 1, y: 0 },
                { opacity: 0, y: -30, ease: "none" },
                0
              );
            }
          }
        } catch (err) {
          console.error("ScrollReveals: living space room entry failed", err);
        }

        // ---------- SIGNATURE MOMENT 5: VR portal approach ----------
        // The background room image pushes toward the viewer while the
        // portal frame expands — together these read as the camera
        // moving toward and through a doorway, rather than a panel
        // simply fading in.
        try {
          const vrSection = document.querySelector<HTMLElement>(".cine-vr-section");
          const vrBg = document.querySelector<HTMLElement>(".cine-vr-bg");
          const portalFrame = document.querySelector<HTMLElement>(".vr-portal-outer");

          if (vrSection && vrBg) {
            gsap.fromTo(
              vrBg,
              { scale: 1.15 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: vrSection,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1,
                },
              }
            );
          }

          if (portalFrame) {
            gsap.fromTo(
              portalFrame,
              { scale: 0.92 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: portalFrame,
                  start: "top bottom",
                  end: "top center",
                  scrub: 0.8,
                },
              }
            );
          }
        } catch (err) {
          console.error("ScrollReveals: VR portal setup failed", err);
        }

        // ---------- Image curtain-open reveal (like a curtain parting) ----------
        try {
          const curtainImages = gsap.utils.toArray<HTMLElement>(".gsap-image-curtain");

          curtainImages.forEach((wrap, i) => {
            gsap.fromTo(
              wrap,
              { clipPath: "inset(0 0% 0 100%)" },
              {
                clipPath: "inset(0 0% 0 0%)",
                duration: 1.3,
                ease: "power4.inOut",
                delay: i % 3 === 0 ? 0 : (i % 3) * 0.15,
                scrollTrigger: {
                  trigger: wrap,
                  start: "top 88%",
                  toggleActions: "play reverse play reverse",
                },
              }
            );
          });
        } catch (err) {
          console.error("ScrollReveals: image curtain setup failed", err);
        }

        // ---------- Scroll-scrubbed image parallax inside cards ----------
        try {
          const parallaxImages = gsap.utils.toArray<HTMLElement>(".gsap-card-parallax");

          parallaxImages.forEach((img) => {
            gsap.fromTo(
              img,
              { yPercent: -5 },
              {
                yPercent: 5,
                ease: "none",
                scrollTrigger: {
                  trigger: img.closest("article") || img,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                },
              }
            );
          });
        } catch (err) {
          console.error("ScrollReveals: parallax setup failed", err);
        }
      });
    } catch (err) {
      console.error("ScrollReveals: fatal setup error, forcing content visible", err);
      forceReveal();
    }

    // Recalculate all trigger positions once images have actually loaded
    // and the page has settled to its real height.
    const images = Array.from(document.images);
    let pending = images.filter((img) => !img.complete).length;
    const refresh = () => ScrollTrigger.refresh();

    if (pending === 0) {
      requestAnimationFrame(refresh);
    } else {
      images.forEach((img) => {
        if (!img.complete) {
          img.addEventListener("load", () => {
            pending -= 1;
            if (pending === 0) refresh();
          }, { once: true });
          img.addEventListener("error", () => {
            pending -= 1;
            if (pending === 0) refresh();
          }, { once: true });
        }
      });
    }

    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      if (ctx) ctx.revert();
    };
  }, []);

  return null;
}
