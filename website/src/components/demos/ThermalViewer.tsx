"use client";

import { useState } from "react";
import type { ThermalStrings } from "@/content/types";

/* Sample array: 4 rows of 9 modules, each 6 x 10 cells. Temperatures are invented. */
const ROWS = 4;
const COLS = 9;
const CELLS_X = 6;
const CELLS_Y = 10;
const CELL = 10;
const GAP_X = 8;
const GAP_Y = 14;
const WIDTH = COLS * CELLS_X * CELL + (COLS - 1) * GAP_X;
const HEIGHT = ROWS * CELLS_Y * CELL + (ROWS - 1) * GAP_Y;

const MARKERS = [
  { id: "A", row: 0, col: 2 },
  { id: "B", row: 1, col: 6 },
  { id: "C", row: 3, col: 3 },
];

/* Repeatable noise so the server and browser draw the same picture. */
function noise(n: number) {
  let h = Math.imul(n ^ 0x5bd1e995, 0x27d4eb2d);
  h ^= h >>> 15;
  h = Math.imul(h, 0x85ebca6b);
  return ((h >>> 0) % 1000) / 1000;
}

function temperature(row: number, col: number, cx: number, cy: number) {
  const seed = ((row * COLS + col) * CELLS_X + cx) * CELLS_Y + cy;
  let t = 39.5 + noise(seed) * 3 + row * 0.35;
  if (row === 0 && col === 2) {
    const distance = Math.hypot(cx - 3, cy - 4);
    if (distance === 0) t = 76;
    else if (distance < 1.5) t += 8;
  }
  if (row === 1 && col === 6 && cx < 2) t = 55 + noise(seed + 7) * 3;
  if (row === 3 && col === 3) t = 48 + noise(seed + 3) * 2.5;
  return Math.round(t * 10) / 10;
}

const STOPS: [number, [number, number, number]][] = [
  [38, [34, 8, 74]],
  [45, [122, 20, 134]],
  [52, [211, 52, 92]],
  [62, [247, 140, 35]],
  [77, [255, 238, 160]],
];

function thermalColour(t: number) {
  const upper = STOPS.findIndex(([stop]) => t <= stop);
  if (upper === 0) return `rgb(${STOPS[0][1].join(",")})`;
  if (upper === -1) return `rgb(${STOPS[STOPS.length - 1][1].join(",")})`;
  const [a, from] = STOPS[upper - 1];
  const [b, to] = STOPS[upper];
  const f = (t - a) / (b - a);
  return `rgb(${from.map((v, i) => Math.round(v + (to[i] - v) * f)).join(",")})`;
}

const CELL_DATA = Array.from({ length: ROWS * COLS * CELLS_X * CELLS_Y }, (_, index) => {
  const cy = index % CELLS_Y;
  const cx = Math.floor(index / CELLS_Y) % CELLS_X;
  const moduleIndex = Math.floor(index / (CELLS_X * CELLS_Y));
  const row = Math.floor(moduleIndex / COLS);
  const col = moduleIndex % COLS;
  return {
    key: index,
    x: col * (CELLS_X * CELL + GAP_X) + cx * CELL,
    y: row * (CELLS_Y * CELL + GAP_Y) + cy * CELL,
    t: temperature(row, col, cx, cy),
  };
});

export default function ThermalViewer({ t }: { t: ThermalStrings }) {
  const [view, setView] = useState<"visual" | "thermal">("thermal");
  const [threshold, setThreshold] = useState(46);
  const flagged = CELL_DATA.filter((cell) => cell.t >= threshold).length;
  const thermal = view === "thermal";

  return (
    <figure className="instrument">
      <div className="instrument-bar">
        <span className="instrument-label">{t.viewLabel}</span>
        <div className="segmented" role="group" aria-label={t.viewLabel}>
          {(["visual", "thermal"] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={view === key}
              onClick={() => setView(key)}
            >
              {t.views[key]}
            </button>
          ))}
        </div>
      </div>

      <div className="thermal-stage" dir="ltr">
        <svg viewBox={`-8 -8 ${WIDTH + 16} ${HEIGHT + 16}`} role="img" aria-label={t.arrayLabel}>
          {CELL_DATA.map((cell) => (
            <rect
              key={cell.key}
              x={cell.x}
              y={cell.y}
              width={CELL - 0.7}
              height={CELL - 0.7}
              fill={thermal ? thermalColour(cell.t) : cell.key % 2 ? "#1d3152" : "#20365a"}
              opacity={thermal && cell.t < threshold ? 0.38 : 1}
            />
          ))}
          {thermal &&
            MARKERS.map((marker) => {
              const x = marker.col * (CELLS_X * CELL + GAP_X);
              const y = marker.row * (CELLS_Y * CELL + GAP_Y);
              return (
                <g key={marker.id} className="thermal-marker">
                  <rect x={x - 3} y={y - 3} width={CELLS_X * CELL + 6} height={CELLS_Y * CELL + 6} />
                  <circle cx={x + CELLS_X * CELL} cy={y} r="11" />
                  <text x={x + CELLS_X * CELL} y={y + 4.5}>
                    {marker.id}
                  </text>
                </g>
              );
            })}
        </svg>
        {thermal && (
          <div className="thermal-scale" aria-hidden="true">
            <span>38 °C</span>
            <i />
            <span>77 °C</span>
          </div>
        )}
      </div>

      <label className="range">
        <span>
          {t.thresholdLabel} <bdi dir="ltr">{threshold} °C</bdi>
        </span>
        <input
          type="range"
          min={39}
          max={70}
          value={threshold}
          dir="ltr"
          onChange={(event) => {
            setThreshold(Number(event.target.value));
            setView("thermal");
          }}
        />
        <output aria-live="polite">
          {flagged} {t.flagged}
        </output>
      </label>

      <div className="findings">
        <h3>{t.findingsTitle}</h3>
        <ol>
          {t.findings.map((finding, i) => (
            <li key={finding.title}>
              <b>{MARKERS[i].id}</b>
              <div>
                <strong>{finding.title}</strong>
                <p>{finding.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <figcaption>{t.disclaimer}</figcaption>
    </figure>
  );
}
