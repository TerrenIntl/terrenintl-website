"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Makes cross-page anchor links (e.g. "/#contact" from an engineering
 * sub-page) actually land on the target section.
 *
 * Next.js App Router scrolls to the top on route change and does not
 * reliably honour a hash when the target lives on a different page.
 * On top of that, this site runs Lenis smooth-scroll and a full-screen
 * entrance curtain, both of which move or lock scroll position during
 * the first second after navigation — so even a hash that briefly
 * works gets overridden.
 *
 * This waits for the target element to exist, then scrolls through
 * Lenis (falling back to native), offset for the fixed header.
 */

const HEADER_OFFSET = 90;

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;

  const lenis = (window as unknown as {
    __lenis?: { scrollTo: (t: HTMLElement, o?: Record<string, unknown>) => void };
  }).__lenis;

  if (lenis?.scrollTo) {
    lenis.scrollTo(el, { offset: -HEADER_OFFSET, duration: 1.2 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
  }
  return true;
}

export default function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = window.location.hash;

    // No hash: make sure the new route opens at the top. Lenis keeps
    // its own internal scroll value across client-side navigations, so
    // arriving from a scrolled-down page can drop you into the middle
    // — or the bottom — of the next one.
    if (!hash || hash.length < 2) {
      const lenis = (window as unknown as {
        __lenis?: {
          scrollTo: (t: number, o?: Record<string, unknown>) => void;
          resize?: () => void;
        };
      }).__lenis;

      if (lenis?.scrollTo) {
        lenis.scrollTo(0, { immediate: true });
        // Layout differs per page, so let Lenis remeasure.
        lenis.resize?.();
      } else {
        window.scrollTo(0, 0);
      }

      // Scroll-driven animations were measured against the previous
      // page's layout; recalculate for this one.
      const refresh = setTimeout(() => ScrollTrigger.refresh(), 200);
      return () => clearTimeout(refresh);
    }

    const id = decodeURIComponent(hash.slice(1));
    let cancelled = false;
    let frames = 0;

    // The section may not be in the DOM yet on first paint, so retry
    // across a bounded number of frames rather than assuming it's there.
    const attempt = () => {
      if (cancelled) return;
      if (scrollToId(id)) return;
      if (frames++ < 60) requestAnimationFrame(attempt);
    };

    // Delay past the entrance curtain, which otherwise resets scroll
    // out from under us.
    const timer = setTimeout(attempt, 350);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [pathname]);

  // Same-page hash changes (clicking Contact while already on the
  // homepage) don't re-run the effect above, so handle them too.
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash;
      if (!hash || hash.length < 2) return;
      scrollToId(decodeURIComponent(hash.slice(1)));
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return null;
}
