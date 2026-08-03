"use client";

/**
 * Slope stabilization hero field: stacked geological strata (angled
 * like a cross-section cut), soil-nail/anchor tick marks driven into
 * the layers, and a stability arc (a common geotechnical slip-surface
 * motif). Deliberately heavier and more solid-feeling than the other
 * four pages — this discipline is structural, not airy.
 */
export default function SlopeHeroField({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`slope-hero-field ${className}`}
      viewBox="0 0 1000 700"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <g className="slope-layer slope-layer-a" stroke="rgba(215,168,79,0.32)" strokeWidth="1.4" fill="none">
        <path d="M-40 220 L 340 260 L 700 200 L 1040 240" />
      </g>
      <g className="slope-layer slope-layer-b" stroke="rgba(215,168,79,0.26)" strokeWidth="1.2" fill="none">
        <path d="M-40 300 L 350 335 L 710 280 L 1040 315" />
      </g>
      <g className="slope-layer slope-layer-c" stroke="rgba(215,168,79,0.2)" strokeWidth="1.1" fill="none">
        <path d="M-40 380 L 360 410 L 720 360 L 1040 390" />
      </g>
      <g className="slope-layer slope-layer-d" stroke="rgba(215,168,79,0.15)" strokeWidth="1" fill="none">
        <path d="M-40 460 L 370 485 L 730 440 L 1040 465" />
      </g>

      {/* soil nail / anchor tick marks */}
      <g stroke="rgba(246,215,138,0.5)" strokeWidth="1.4">
        <line x1="300" y1="255" x2="330" y2="180" />
        <line x1="450" y1="235" x2="475" y2="160" />
        <line x1="600" y1="215" x2="622" y2="142" />
        <line x1="750" y1="220" x2="770" y2="148" />
      </g>

      {/* stability / slip-surface arc */}
      <path
        className="slope-arc"
        d="M 260 480 Q 500 240, 800 340"
        stroke="rgba(246,215,138,0.4)"
        strokeWidth="1.2"
        strokeDasharray="4 7"
        fill="none"
      />

      <g fontFamily="monospace" fontSize="11" fill="rgba(215,168,79,0.5)">
        <text x="330" y="145">ANCHOR</text>
        <text x="120" y="215">SLOPE</text>
        <text x="120" y="470">PROFILE</text>
        <text x="800" y="470">DRAINAGE</text>
        <text x="560" y="270">STABILITY</text>
      </g>
    </svg>
  );
}
