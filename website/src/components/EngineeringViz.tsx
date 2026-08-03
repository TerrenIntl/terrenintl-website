"use client";

type Variant =
  | "contour"
  | "climate"
  | "hydrology"
  | "thermal"
  | "slope";

type Theme = "dark" | "light";

/**
 * Subtle animated technical line-work that sits behind engineering
 * service content. Each variant is matched to its service:
 *  - contour   : topographic elevation rings
 *  - climate   : wind / data waves
 *  - hydrology : water flow paths
 *  - thermal   : IR scanning sweep
 *  - slope     : geological strata layers
 *
 * theme="dark" (default) uses champagne gold strokes for dark,
 * image-backed cards. theme="light" uses a deeper bronze at lower
 * opacity so it stays legible on white/glass card backgrounds.
 * Animation is CSS-driven (see globals.css .eng-viz-*) and respects
 * prefers-reduced-motion there.
 */
export default function EngineeringViz({
  variant,
  theme = "dark",
  className = "",
}: {
  variant: Variant;
  theme?: Theme;
  className?: string;
}) {
  const stroke = theme === "light" ? "rgba(150,108,42,0.4)" : "rgba(215,168,79,0.5)";
  const strokeStrong = theme === "light" ? "rgba(150,108,42,0.65)" : "rgba(215,168,79,0.7)";
  const dotFill = theme === "light" ? "rgba(150,108,42,0.75)" : "rgba(215,168,79,0.9)";
  const scanColor = theme === "light" ? "rgba(150,108,42,0.7)" : "rgba(246,215,138,0.9)";

  return (
    <svg
      className={`eng-viz eng-viz-${variant} eng-viz-${theme} ${className}`}
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      {variant === "contour" && (
        <g stroke={stroke} strokeWidth="1" fill="none">
          <path className="eng-line" d="M-20 120 C 80 80, 160 140, 240 100 S 400 120, 440 90" />
          <path className="eng-line" d="M-20 170 C 90 130, 170 190, 250 150 S 400 170, 440 140" />
          <path className="eng-line" d="M-20 220 C 100 180, 180 240, 260 200 S 400 220, 440 190" />
          <path className="eng-line" d="M-20 270 C 110 230, 190 290, 270 250 S 400 270, 440 240" />
          <path className="eng-line" d="M-20 320 C 120 280, 200 340, 280 300 S 400 320, 440 290" />
          <circle className="eng-dot" cx="180" cy="180" r="3" fill={dotFill} stroke="none" />
          <circle className="eng-dot" cx="260" cy="240" r="3" fill={dotFill} stroke="none" />
        </g>
      )}

      {variant === "climate" && (
        <g stroke={stroke} strokeWidth="1" fill="none">
          <path className="eng-line" d="M-20 140 Q 60 100, 140 140 T 300 140 T 460 140" />
          <path className="eng-line" d="M-20 200 Q 60 160, 140 200 T 300 200 T 460 200" />
          <path className="eng-line" d="M-20 260 Q 60 220, 140 260 T 300 260 T 460 260" />
          <line className="eng-tick" x1="120" y1="90" x2="120" y2="310" strokeDasharray="3 7" />
          <line className="eng-tick" x1="240" y1="90" x2="240" y2="310" strokeDasharray="3 7" />
        </g>
      )}

      {variant === "hydrology" && (
        <g stroke={stroke} strokeWidth="1" fill="none">
          <path className="eng-flow" d="M60 -20 C 80 80, 40 140, 90 220 S 140 340, 110 440" />
          <path className="eng-flow" d="M200 -20 C 220 90, 170 150, 210 240 S 260 360, 230 440" />
          <path className="eng-flow" d="M330 -20 C 350 80, 300 150, 340 230 S 380 350, 360 440" />
          <path className="eng-line" d="M-20 160 C 120 140, 260 200, 440 170" strokeDasharray="2 6" />
        </g>
      )}

      {variant === "thermal" && (
        <g fill="none">
          <rect x="80" y="80" width="240" height="240" rx="8" stroke={stroke} strokeWidth="1" />
          <rect className="eng-scan-box" x="140" y="150" width="70" height="60" rx="4" stroke={strokeStrong} strokeWidth="1" />
          <rect className="eng-scan-box" x="230" y="200" width="50" height="50" rx="4" stroke={stroke} strokeWidth="1" />
          <line className="eng-scan-line" x1="80" y1="120" x2="320" y2="120" stroke={scanColor} strokeWidth="1.5" />
        </g>
      )}

      {variant === "slope" && (
        <g stroke={stroke} strokeWidth="1" fill="none">
          <path className="eng-line" d="M-20 300 L 140 300 L 300 180 L 440 180" />
          <path className="eng-line" d="M-20 330 L 150 330 L 310 210 L 440 210" strokeDasharray="4 5" />
          <path className="eng-line" d="M-20 360 L 160 360 L 320 240 L 440 240" strokeDasharray="4 5" />
          <line className="eng-tick" x1="230" y1="150" x2="230" y2="360" strokeDasharray="3 6" />
          <circle className="eng-dot" cx="230" cy="238" r="3" fill={dotFill} stroke="none" />
        </g>
      )}
    </svg>
  );
}
