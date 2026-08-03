"use client";

/**
 * Drone IR hero field: inspection grid + a slow vertical scanning
 * line + target/reticle markers that pulse as the scan passes near
 * them. Thermal color used only as a restrained accent glow riding
 * with the scan line, never a full wash.
 */
export default function ThermalHeroField({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`thermal-hero-field ${className}`}
      viewBox="0 0 1000 700"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="rgba(215,168,79,0.14)" strokeWidth="1">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <line key={`v${i}`} x1={i * 125} y1="0" x2={i * 125} y2="700" />
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={`h${i}`} x1="0" y1={i * 140} x2="1000" y2={i * 140} />
        ))}
      </g>

      <g className="thermal-target thermal-target-a" stroke="rgba(246,215,138,0.55)" strokeWidth="1" fill="none">
        <rect x="260" y="180" width="64" height="64" rx="4" />
        <circle cx="292" cy="212" r="4" fill="rgba(246,215,138,0.7)" stroke="none" />
      </g>
      <g className="thermal-target thermal-target-b" stroke="rgba(246,215,138,0.45)" strokeWidth="1" fill="none">
        <rect x="660" y="380" width="54" height="54" rx="4" />
        <circle cx="687" cy="407" r="4" fill="rgba(246,215,138,0.6)" stroke="none" />
      </g>
      <g className="thermal-target thermal-target-c" stroke="rgba(246,215,138,0.4)" strokeWidth="1" fill="none">
        <rect x="440" y="480" width="48" height="48" rx="4" />
      </g>

      <rect className="thermal-scan-glow" x="0" y="0" width="1000" height="90" fill="url(#thermalGlow)" />
      <line className="thermal-scan-line" x1="0" y1="0" x2="1000" y2="0" stroke="rgba(246,215,138,0.85)" strokeWidth="1.5" />

      <defs>
        <linearGradient id="thermalGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(215,120,60,0)" />
          <stop offset="50%" stopColor="rgba(215,120,60,0.10)" />
          <stop offset="100%" stopColor="rgba(215,120,60,0)" />
        </linearGradient>
      </defs>

      <g fontFamily="monospace" fontSize="11" fill="rgba(215,168,79,0.5)">
        <text x="60" y="60">IR</text>
        <text x="150" y="60">RGB</text>
        <text x="240" y="60">GPS</text>
        <text x="820" y="640">ANOMALY</text>
        <text x="820" y="656">THERMAL</text>
      </g>
    </svg>
  );
}
