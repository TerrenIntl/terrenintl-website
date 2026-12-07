import type { JSX } from "react";
import type { ServiceKey } from "@/content/types";

/*
 * Line drawings that give each service family its own visual identity:
 * contours, flight lines, point clouds, radargrams, soundings and layers.
 * Generated from fixed seeds so the server output never changes.
 */

const W = 480;
const H = 300;

function random(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

function closedPath(points: [number, number][]) {
  return `M${points.map(([x, y]) => `${r1(x)} ${r1(y)}`).join("L")}Z`;
}

function openPath(points: [number, number][]) {
  return `M${points.map(([x, y]) => `${r1(x)} ${r1(y)}`).join("L")}`;
}

/** Many points as a single path of zero-length round-capped strokes. */
function dots(points: [number, number][]) {
  return points.map(([x, y]) => `M${r1(x)} ${r1(y)}h0`).join("");
}

function Topographic() {
  const rings = Array.from({ length: 8 }, (_, k) => {
    const r = 18 + k * 19;
    const pts: [number, number][] = [];
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      const rr = r * (1 + 0.16 * Math.sin(3 * a + k * 0.55) + 0.07 * Math.sin(5 * a + 1.2));
      pts.push([300 + rr * 1.45 * Math.cos(a), 150 + rr * 0.82 * Math.sin(a)]);
    }
    return closedPath(pts);
  });
  const small = Array.from({ length: 4 }, (_, k) => {
    const r = 12 + k * 14;
    const pts: [number, number][] = [];
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      const rr = r * (1 + 0.12 * Math.sin(2 * a + k));
      pts.push([92 + rr * 1.2 * Math.cos(a), 222 + rr * 0.7 * Math.sin(a)]);
    }
    return closedPath(pts);
  });
  const stations: [number, number, string][] = [
    [150, 92, "CP-01"],
    [362, 236, "CP-02"],
    [418, 70, "BM-03"],
  ];

  return (
    <>
      {rings.map((d, i) => (
        <path key={i} d={d} className={i % 4 === 3 ? "m-line m-index" : "m-line"} />
      ))}
      {small.map((d, i) => (
        <path key={`s${i}`} d={d} className="m-line m-faint" />
      ))}
      <path d="M40 40 L440 260" className="m-section" />
      {stations.map(([x, y, label]) => (
        <g key={label} className="m-station">
          <path d={`M${x} ${y - 8}L${x + 7} ${y + 5}L${x - 7} ${y + 5}Z`} />
          <text x={x + 12} y={y + 4}>
            {label}
          </text>
        </g>
      ))}
      <text x="24" y="284" className="m-label">
        E 412 350.21 · N 2 734 118.40
      </text>
    </>
  );
}

function Uav() {
  const rand = random(7);
  const tiles: { x: number; y: number; o: number }[] = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 8; col++) {
      tiles.push({ x: 20 + col * 56, y: 24 + row * 52, o: 0.04 + rand() * 0.16 });
    }
  }
  const path: [number, number][] = [];
  for (let col = 0; col < 7; col++) {
    const x = 48 + col * 64;
    path.push(col % 2 === 0 ? [x, 40] : [x, 270]);
    path.push(col % 2 === 0 ? [x, 270] : [x, 40]);
  }

  return (
    <>
      {tiles.map((tile, i) => (
        <rect key={i} x={tile.x} y={tile.y} width="52" height="48" className="m-tile" style={{ opacity: tile.o }} />
      ))}
      <path d={openPath(path)} className="m-flight" />
      {[
        [48, 120],
        [112, 200],
        [176, 92],
        [240, 170],
      ].map(([x, y]) => (
        <rect key={`${x}`} x={x - 26} y={y - 18} width="52" height="36" className="m-footprint" />
      ))}
      <g className="m-drone" transform="translate(304 120)">
        <path d="M-14 -14L14 14M14 -14L-14 14" />
        <circle cx="-14" cy="-14" r="6" />
        <circle cx="14" cy="-14" r="6" />
        <circle cx="-14" cy="14" r="6" />
        <circle cx="14" cy="14" r="6" />
      </g>
      <text x="24" y="292" className="m-label">
        GSD 2.5 cm · 75/70 % overlap · RTK
      </text>
    </>
  );
}

function Scanning() {
  const rand = random(11);
  const pts: [number, number][] = [];
  const jitter = () => (rand() - 0.5) * 3;
  // Building outline with a pitched roof.
  for (let i = 0; i < 90; i++) {
    const t = rand();
    pts.push([250 + jitter(), 90 + t * 170]);
    pts.push([420 + jitter(), 90 + t * 170]);
    pts.push([250 + t * 170, 260 + jitter()]);
  }
  for (let i = 0; i < 70; i++) {
    const t = rand();
    pts.push([250 + t * 85, 90 - t * 46 + jitter()]);
    pts.push([335 + t * 85, 44 + t * 46 + jitter()]);
  }
  // Windows.
  for (const [wx, wy] of [
    [275, 130],
    [355, 130],
    [275, 195],
    [355, 195],
  ]) {
    for (let i = 0; i < 26; i++) {
      const t = rand();
      pts.push([wx + t * 40, wy + jitter()]);
      pts.push([wx + t * 40, wy + 38 + jitter()]);
      pts.push([wx + jitter(), wy + t * 38]);
      pts.push([wx + 40 + jitter(), wy + t * 38]);
    }
  }
  // Pipe rack in front.
  for (let i = 0; i < 120; i++) {
    const t = rand();
    pts.push([150 + t * 300, 236 + jitter() * 0.6]);
    pts.push([150 + t * 300, 248 + jitter() * 0.6]);
  }
  const station: [number, number] = [96, 236];
  const rays = Array.from({ length: 9 }, (_, i) => {
    const target = pts[(i * 53) % pts.length];
    return `M${station[0]} ${station[1] - 22}L${r1(target[0])} ${r1(target[1])}`;
  }).join("");

  return (
    <>
      <path d={rays} className="m-rays" />
      <path d={dots(pts)} className="m-cloud" />
      <g className="m-scanner">
        <path d={`M${station[0]} ${station[1] - 16}L${station[0] - 16} 284M${station[0]} ${station[1] - 16}L${station[0] + 16} 284M${station[0]} ${station[1] - 16}V284`} />
        <rect x={station[0] - 9} y={station[1] - 34} width="18" height="20" rx="3" />
      </g>
      <line x1="250" y1="20" x2="250" y2="290" className="m-sweep" />
      <text x="150" y="292" className="m-label">
        TLS · 12 stations · registered
      </text>
    </>
  );
}

function Gpr() {
  const strata = [118, 176, 236].map((base, k) => {
    const pts: [number, number][] = [];
    for (let x = 0; x <= W; x += 16) {
      pts.push([x, base + 7 * Math.sin(x / 55 + k * 1.7) + 4 * Math.sin(x / 23 + k)]);
    }
    return openPath(pts);
  });
  const targets: [number, number][] = [
    [140, 128],
    [262, 108],
    [372, 168],
  ];
  const hyperbolas = targets.flatMap(([x0, apex], t) =>
    [0, 9, 18].map((offset) => {
      const pts: [number, number][] = [];
      for (let x = x0 - 70; x <= x0 + 70; x += 5) {
        pts.push([x, apex + offset + (Math.hypot(x - x0, 26) - 26) * 0.9]);
      }
      return { d: openPath(pts), key: `${t}-${offset}`, faint: offset > 0 };
    })
  );

  return (
    <>
      <path d="M0 62H480" className="m-line m-index" />
      {strata.map((d, i) => (
        <path key={i} d={d} className="m-line m-faint" />
      ))}
      {hyperbolas.map((h) => (
        <path key={h.key} d={h.d} className={h.faint ? "m-line m-faint" : "m-line"} />
      ))}
      {targets.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="5" className="m-target" />
      ))}
      <g className="m-antenna" transform="translate(80 50)">
        <rect x="-18" y="-12" width="36" height="16" rx="2" />
        <path d="M0 4V20" />
      </g>
      <text x="24" y="292" className="m-label">
        GPR transect 01 · 400 MHz · depth ↓
      </text>
    </>
  );
}

function Hydrographic() {
  const seabed: [number, number][] = [];
  for (let x = 0; x <= W; x += 12) {
    seabed.push([x, 212 + 28 * Math.sin(x / 90) + 9 * Math.sin(x / 31 + 1)]);
  }
  const contours = [26, 52].map((offset) =>
    openPath(seabed.map(([x, y]) => [x, y - offset] as [number, number]))
  );
  const boat: [number, number] = [220, 58];
  const swath = seabed
    .filter(([x]) => x > 110 && x < 340)
    .filter((_, i) => i % 2 === 0)
    .map(([x, y]) => `M${boat[0]} ${boat[1] + 6}L${r1(x)} ${r1(y)}`)
    .join("");
  const soundings: [number, number, string][] = [
    [40, 120, "8.4"],
    [92, 150, "11.2"],
    [372, 120, "9.7"],
    [430, 160, "12.6"],
    [60, 186, "13.9"],
    [412, 200, "14.3"],
  ];

  return (
    <>
      <path d="M0 60Q30 54 60 60T120 60T180 60T240 60T300 60T360 60T420 60T480 60" className="m-line m-index" />
      <path d={swath} className="m-swath" />
      {contours.map((d, i) => (
        <path key={i} d={d} className="m-line m-dashed" />
      ))}
      <path d={`${openPath(seabed)}L480 300L0 300Z`} className="m-seabed" />
      {soundings.map(([x, y, value]) => (
        <text key={value} x={x} y={y} className="m-sounding">
          {value}
        </text>
      ))}
      <g className="m-boat" transform={`translate(${boat[0]} ${boat[1]})`}>
        <path d="M-22 -4H22L14 8H-14Z" />
        <path d="M-4 -4V-16H6" />
      </g>
      <text x="24" y="292" className="m-label">
        MBES swath · reduced to CD
      </text>
    </>
  );
}

function Geospatial() {
  const layer = (y: number) => `M120 ${y}L300 ${y - 40}L440 ${y}L260 ${y + 40}Z`;
  const rand = random(5);
  const cad = Array.from({ length: 6 }, () => {
    const x = 170 + rand() * 180;
    const y = 150 + rand() * 30;
    return `M${r1(x)} ${r1(y)}l${r1(30 + rand() * 40)} ${r1(-10 + rand() * 8)}`;
  }).join("");

  return (
    <>
      <g transform="translate(-34 0)">
        <path d={layer(232)} className="m-layer" />
        <path d="M150 232L300 199M190 241L340 208M230 250L380 217M210 210L320 250M250 201L360 241" className="m-line m-faint" />
        <path d={layer(160)} className="m-layer" />
        <path d={cad} className="m-line" />
        <path d={layer(88)} className="m-layer m-layer-top" />
        <path d="M200 88l40 -18l46 12l-20 26zM300 70l48 6l-8 24l-44 -4z" className="m-parcel" />
      </g>
      <text x="416" y="92" className="m-label">GIS</text>
      <text x="416" y="164" className="m-label">CAD · BIM</text>
      <text x="416" y="236" className="m-label">DTM</text>
      <path d="M40 270V60M40 270H230" className="m-axis" />
      <text x="48" y="64" className="m-label">N</text>
      <text x="216" y="290" className="m-label">E</text>
      <text x="48" y="292" className="m-label">KSA-GRF17 · UTM 38N</text>
    </>
  );
}

const MOTIFS: Record<ServiceKey, () => JSX.Element> = {
  topographic: Topographic,
  uav: Uav,
  scanning: Scanning,
  gpr: Gpr,
  hydrographic: Hydrographic,
  geospatial: Geospatial,
};

export default function ServiceMotif({ service, className }: { service: ServiceKey; className?: string }) {
  const Motif = MOTIFS[service];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={`motif motif-${service}${className ? ` ${className}` : ""}`}
      aria-hidden="true"
      focusable="false"
    >
      <Motif />
    </svg>
  );
}
