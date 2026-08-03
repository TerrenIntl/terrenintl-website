"use client";

/**
 * Hero-scale atmospheric field: smooth flowing wind-lines (distinct
 * from the topographic page's irregular elevation contours — these
 * are gentle sine-like curves, moving faster and more fluidly),
 * small directional wind vectors, and weather-station style data
 * labels (WIND / TEMP / RH / RAIN / SOLAR).
 */
export default function MeteoHeroField({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`meteo-hero-field ${className}`}
      viewBox="0 0 1000 700"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="rgba(215,168,79,0.32)" strokeWidth="1" fill="none">
        <path className="meteo-wind meteo-wind-a" d="M-100 160 Q -20 130, 60 160 T 220 160 T 380 160 T 540 160 T 700 160 T 860 160 T 1020 160 T 1180 160" />
        <path className="meteo-wind meteo-wind-b" d="M-100 250 Q -10 285, 70 250 T 230 250 T 390 250 T 550 250 T 710 250 T 870 250 T 1030 250 T 1190 250" />
        <path className="meteo-wind meteo-wind-c" d="M-100 340 Q -15 305, 65 340 T 225 340 T 385 340 T 545 340 T 705 340 T 865 340 T 1025 340 T 1185 340" />
        <path className="meteo-wind meteo-wind-d" d="M-100 440 Q -5 470, 75 440 T 235 440 T 395 440 T 555 440 T 715 440 T 875 440 T 1035 440 T 1195 440" />
        <path className="meteo-wind meteo-wind-e" d="M-100 530 Q -18 500, 62 530 T 222 530 T 382 530 T 542 530 T 702 530 T 862 530 T 1022 530 T 1182 530" />
      </g>

      <g className="meteo-vector meteo-vector-a" fill="rgba(246,215,138,0.55)">
        <path d="M400 160 l 14 -5 l -3 5 l 3 5 z" />
      </g>
      <g className="meteo-vector meteo-vector-b" fill="rgba(246,215,138,0.45)">
        <path d="M620 340 l 14 -5 l -3 5 l 3 5 z" />
      </g>
      <g className="meteo-vector meteo-vector-c" fill="rgba(246,215,138,0.4)">
        <path d="M280 440 l 14 -5 l -3 5 l 3 5 z" />
      </g>

      <g fontFamily="monospace" fontSize="11" fill="rgba(215,168,79,0.5)">
        <text x="120" y="120">WIND</text>
        <text x="120" y="135" fill="rgba(255,255,255,0.35)">14 KT</text>

        <text x="820" y="220">TEMP</text>
        <text x="820" y="235" fill="rgba(255,255,255,0.35)">31°C</text>

        <text x="140" y="400">RH</text>
        <text x="140" y="415" fill="rgba(255,255,255,0.35)">42%</text>

        <text x="800" y="500">SOLAR</text>
        <text x="800" y="515" fill="rgba(255,255,255,0.35)">HIGH</text>
      </g>
    </svg>
  );
}
