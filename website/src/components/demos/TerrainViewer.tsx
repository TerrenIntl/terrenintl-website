"use client";

import { useEffect, useRef, useState } from "react";
import type { TerrainStrings } from "@/content/types";

/* Sample terrain: an 800 m x 500 m site with two hills, a wadi and a road cut. */
const SITE_W = 800;
const SITE_H = 500;
const CANVAS_W = 960;
const CANVAS_H = 600;
const Z_MIN = 405;
const Z_MAX = 510;

type Layer = "surface" | "contours" | "slope";

const roadY = (x: number) => 335 + 32 * Math.sin(x / 190);

/* Smooth repeatable noise, used to give the ground natural-looking relief. */
function lattice(ix: number, iy: number) {
  let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function noise(x: number, y: number) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const top = lattice(ix, iy) * (1 - sx) + lattice(ix + 1, iy) * sx;
  const bottom = lattice(ix, iy + 1) * (1 - sx) + lattice(ix + 1, iy + 1) * sx;
  return top * (1 - sy) + bottom * sy - 0.5;
}

function elevation(x: number, y: number) {
  const ridge = 70 * Math.exp(-(((x - 200) / 170) ** 2 + ((y - 110) / 110) ** 2));
  const hill = 52 * Math.exp(-(((x - 610) / 140) ** 2 + ((y - 385) / 105) ** 2));
  const wadi = -24 * Math.exp(-(((y - (225 + 50 * Math.sin(x / 130))) / 48) ** 2));
  const rough =
    17 * noise(x / 105, y / 105) +
    7 * noise(x / 47 + 11, y / 47 + 5) +
    2.4 * noise(x / 21 + 3, y / 21 + 17);
  const natural = 430 + 0.018 * x + ridge + hill + wadi + rough;

  const distance = Math.abs(y - roadY(x));
  const t = Math.min(1, Math.max(0, (distance - 11) / 26));
  const blend = t * t * (3 - 2 * t);
  const grade = 434 + 0.016 * x;
  return grade * (1 - blend) + natural * blend;
}

function slopeDegrees(x: number, y: number) {
  const d = 2.5;
  const dx = (elevation(x + d, y) - elevation(x - d, y)) / (2 * d);
  const dy = (elevation(x, y + d) - elevation(x, y - d)) / (2 * d);
  return (Math.atan(Math.hypot(dx, dy)) * 180) / Math.PI;
}

const TINTS: [number, number, number][] = [
  [96, 80, 54],
  [166, 138, 92],
  [208, 181, 128],
  [244, 232, 204],
];

const SLOPE_COLOURS = ["#ece3cc", "#e6c866", "#d4772f", "#9f2a1c"];
const SLOPE_RGB: [number, number, number][] = [
  [236, 227, 204],
  [230, 200, 102],
  [212, 119, 47],
  [159, 42, 28],
];

function paintRaster(ctx: CanvasRenderingContext2D, layer: "surface" | "slope") {
  const w = 400;
  const h = 250;
  const buffer = document.createElement("canvas");
  buffer.width = w;
  buffer.height = h;
  const bufferCtx = buffer.getContext("2d");
  if (!bufferCtx) return;
  const image = bufferCtx.createImageData(w, h);

  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const x = (i / (w - 1)) * SITE_W;
      const y = (j / (h - 1)) * SITE_H;
      let rgb: [number, number, number];

      if (layer === "slope") {
        const s = slopeDegrees(x, y);
        rgb = SLOPE_RGB[s < 15 ? 0 : s < 30 ? 1 : s < 45 ? 2 : 3];
      } else {
        const level = Math.min(0.999, Math.max(0, (elevation(x, y) - Z_MIN) / (Z_MAX - Z_MIN)));
        const scaled = level * (TINTS.length - 1);
        const k = Math.floor(scaled);
        const f = scaled - k;
        // Hillshade: light from the north-west.
        const gx = (elevation(x + 2, y) - elevation(x - 2, y)) / 4;
        const gy = (elevation(x, y + 2) - elevation(x, y - 2)) / 4;
        const k2 = 1.5; // vertical exaggeration
        const lit = (0.55 * gx * k2 + 0.55 * gy * k2 + 0.63) / Math.hypot(gx * k2, gy * k2, 1);
        const shade = 0.42 + 0.82 * Math.max(0, lit);
        rgb = [0, 1, 2].map((c) =>
          Math.min(255, (TINTS[k][c] * (1 - f) + TINTS[k + 1][c] * f) * shade)
        ) as [number, number, number];
      }

      const o = (j * w + i) * 4;
      image.data[o] = rgb[0];
      image.data[o + 1] = rgb[1];
      image.data[o + 2] = rgb[2];
      image.data[o + 3] = 255;
    }
  }

  bufferCtx.putImageData(image, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(buffer, 0, 0, CANVAS_W, CANVAS_H);
}

/* Marching squares: one pass per contour level. */
function paintContours(ctx: CanvasRenderingContext2D) {
  const cols = 200;
  const rows = 125;
  const z: number[][] = [];
  for (let j = 0; j <= rows; j++) {
    z.push(
      Array.from({ length: cols + 1 }, (_, i) =>
        elevation((i / cols) * SITE_W, (j / rows) * SITE_H)
      )
    );
  }

  ctx.fillStyle = "#faf6ec";
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  const cw = CANVAS_W / cols;
  const ch = CANVAS_H / rows;

  for (let level = Z_MIN; level <= Z_MAX; level += 5) {
    const index = level % 25 === 0;
    ctx.beginPath();
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const corners = [
          [i, j, z[j][i]],
          [i + 1, j, z[j][i + 1]],
          [i + 1, j + 1, z[j + 1][i + 1]],
          [i, j + 1, z[j + 1][i]],
        ];
        const points: [number, number][] = [];
        for (let e = 0; e < 4; e++) {
          const [ax, ay, az] = corners[e];
          const [bx, by, bz] = corners[(e + 1) % 4];
          if (az < level !== bz < level) {
            const t = (level - az) / (bz - az);
            points.push([(ax + (bx - ax) * t) * cw, (ay + (by - ay) * t) * ch]);
          }
        }
        for (let p = 0; p + 1 < points.length; p += 2) {
          ctx.moveTo(points[p][0], points[p][1]);
          ctx.lineTo(points[p + 1][0], points[p + 1][1]);
        }
      }
    }
    ctx.strokeStyle = index ? "#4c3a15" : "#a8884b";
    ctx.lineWidth = index ? 2.2 : 1;
    ctx.stroke();
  }
}

export default function TerrainViewer({ t }: { t: TerrainStrings }) {
  const [layer, setLayer] = useState<Layer>("surface");
  const [section, setSection] = useState(300);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    if (layer === "contours") paintContours(ctx);
    else paintRaster(ctx, layer);
  }, [layer]);

  const profile = Array.from({ length: 161 }, (_, i) => {
    const x = i * 5;
    const py = 120 - ((elevation(x, section) - Z_MIN) / (Z_MAX - Z_MIN)) * 110;
    return `${x},${py.toFixed(1)}`;
  }).join(" ");

  const linePercent = (section / SITE_H) * 100;

  return (
    <figure className="instrument">
      <div className="instrument-bar">
        <span className="instrument-label">{t.layersLabel}</span>
        <div className="segmented" role="group" aria-label={t.layersLabel}>
          {(["surface", "contours", "slope"] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={layer === key}
              onClick={() => setLayer(key)}
            >
              {t.layers[key]}
            </button>
          ))}
        </div>
      </div>

      <div className="terrain-map" dir="ltr">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          role="img"
          aria-label={t.canvasLabel}
        />
        <div className="section-line" style={{ top: `${linePercent}%` }} aria-hidden="true">
          <span>A</span>
          <span>B</span>
        </div>
      </div>

      {layer === "slope" && (
        <ul className="legend">
          {t.slopeClasses.map((label, i) => (
            <li key={label}>
              <i style={{ background: SLOPE_COLOURS[i] }} />
              {label}
            </li>
          ))}
        </ul>
      )}

      <label className="range">
        <span>{t.sectionLabel}</span>
        <input
          type="range"
          min={20}
          max={480}
          step={5}
          value={section}
          onChange={(event) => setSection(Number(event.target.value))}
        />
      </label>

      <div className="profile">
        <div className="profile-head">
          <strong>{t.profileTitle}</strong>
          <span>
            {t.elevation} / {t.distance}
          </span>
        </div>
        <svg viewBox="0 0 800 130" preserveAspectRatio="none" aria-hidden="true">
          {[30, 60, 90, 120].map((y) => (
            <line key={y} x1="0" x2="800" y1={y} y2={y} className="profile-grid" />
          ))}
          <polygon points={`0,130 ${profile} 800,130`} className="profile-fill" />
          <polyline points={profile} className="profile-line" />
        </svg>
        <div className="profile-axis" dir="ltr">
          <span>A · 0 m</span>
          <span>400 m</span>
          <span>B · 800 m</span>
        </div>
      </div>

      <figcaption>{t.disclaimer}</figcaption>
    </figure>
  );
}
