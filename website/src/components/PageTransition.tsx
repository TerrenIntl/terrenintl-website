"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function PageTransition() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    // Skip the very first render — the full curtain entrance handles that.
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    // Play the gold-line wipe on each navigation.
    setActive(true);
    const timer = setTimeout(() => setActive(false), 900);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <div
      className={`page-transition-overlay ${active ? "is-active" : ""}`}
      aria-hidden="true"
    >
      <div className="page-transition-panel" />
      <div className="page-transition-line" />
    </div>
  );
}
