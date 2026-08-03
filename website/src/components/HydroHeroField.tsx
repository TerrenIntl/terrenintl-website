"use client";

/**
 * Hydrology hero field: watershed lines converging diagonally toward
 * drainage points (unlike topo's static contours or meteo's horizontal
 * wind, these have direction/destination), with small markers
 * traveling along the flow paths. Restrained color — TERRN gold stays
 * primary, no blue wash.
 */
export default function HydroHeroField({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`hydro-hero-field ${className}`}
      viewBox="0 0 1000 700"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="rgba(215,168,79,0.34)" strokeWidth="1" fill="none">
        <path className="hydro-flow hydro-flow-a" d="M120 -40 C 160 100, 100 200, 180 320 S 260 480, 220 620" />
        <path className="hydro-flow hydro-flow-b" d="M320 -40 C 350 90, 290 190, 360 300 S 420 460, 390 600" />
        <path className="hydro-flow hydro-flow-c" d="M560 -40 C 590 110, 530 210, 600 330 S 660 490, 630 630" />
        <path className="hydro-flow hydro-flow-d" d="M780 -40 C 800 100, 750 200, 810 320 S 860 470, 830 610" />
      </g>

      <g stroke="rgba(215,168,79,0.16)" strokeWidth="1" strokeDasharray="2 6" fill="none">
        <path d="M-40 340 C 200 300, 500 380, 1040 320" />
      </g>

      <g className="hydro-node" fill="rgba(246,215,138,0.5)" stroke="rgba(246,215,138,0.6)" strokeWidth="1">
        <circle cx="230" cy="630" r="6" fill="none" />
        <circle cx="640" cy="640" r="6" fill="none" />
      </g>

      <g fontFamily="monospace" fontSize="11" fill="rgba(215,168,79,0.5)">
        <text x="150" y="90">CATCHMENT</text>
        <text x="400" y="180">FLOW</text>
        <text x="650" y="150">RUNOFF</text>
        <text x="250" y="660">DRAINAGE</text>
      </g>
    </svg>
  );
}
