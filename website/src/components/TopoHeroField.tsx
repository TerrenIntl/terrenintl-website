"use client";

/**
 * Hero-scale topographic contour field: several irregular elevation
 * paths, each drifting horizontally at its own extremely slow pace,
 * plus a few coordinate-style technical labels and survey points.
 * Distinct from EngineeringViz (which is tuned for card-scale use) —
 * this is deliberately richer, meant to fill a full hero.
 */
export default function TopoHeroField({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`topo-hero-field ${className}`}
      viewBox="0 0 1000 700"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="rgba(215,168,79,0.38)" strokeWidth="1" fill="none">
        <path className="topo-line topo-line-a" d="M-50 140 C 120 90, 240 170, 380 120 S 620 100, 760 150 S 1000 130, 1080 110" />
        <path className="topo-line topo-line-b" d="M-50 210 C 130 160, 250 230, 390 190 S 630 170, 770 210 S 1000 195, 1080 180" />
        <path className="topo-line topo-line-c" d="M-50 280 C 140 240, 260 300, 400 260 S 640 245, 780 280 S 1000 265, 1080 255" />
        <path className="topo-line topo-line-d" d="M-50 360 C 150 320, 270 380, 410 345 S 650 330, 790 360 S 1000 350, 1080 340" />
        <path className="topo-line topo-line-e" d="M-50 440 C 160 405, 280 455, 420 425 S 660 415, 800 440 S 1000 432, 1080 425" />
        <path className="topo-line topo-line-f" d="M-50 520 C 170 490, 290 530, 430 505 S 670 498, 810 520 S 1000 514, 1080 508" />
      </g>

      <g className="topo-crosshair topo-crosshair-a" stroke="rgba(246,215,138,0.55)" strokeWidth="1" fill="none">
        <circle cx="330" cy="185" r="8" />
        <line x1="316" y1="185" x2="344" y2="185" />
        <line x1="330" y1="171" x2="330" y2="199" />
      </g>
      <g className="topo-crosshair topo-crosshair-b" stroke="rgba(246,215,138,0.45)" strokeWidth="1" fill="none">
        <circle cx="700" cy="380" r="8" />
        <line x1="686" y1="380" x2="714" y2="380" />
        <line x1="700" y1="366" x2="700" y2="394" />
      </g>

      <g fontFamily="monospace" fontSize="12" fill="rgba(215,168,79,0.55)">
        <text x="342" y="182">CP-01</text>
        <text x="342" y="198">+12.450</text>
        <text x="712" y="377">BM-04</text>
        <text x="712" y="393">+13.200</text>
      </g>
    </svg>
  );
}
