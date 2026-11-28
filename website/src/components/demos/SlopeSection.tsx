"use client";

import { useState, type ReactNode } from "react";
import type { SlopeMeasureId, SlopeStrings } from "@/content/types";

/* Points along the cut face, used to place nails and drainage holes. */
const faceY = (x: number) => 310 - (x - 320) * 0.7;

export default function SlopeSection({ t }: { t: SlopeStrings }) {
  const [selected, setSelected] = useState<SlopeMeasureId>("nails");
  const active = t.measures.find((m) => m.id === selected) ?? t.measures[0];

  const layer = (id: SlopeMeasureId, children: ReactNode) => (
    <g
      className={`measure measure-${id}${selected === id ? " is-active" : ""}`}
      onClick={() => setSelected(id)}
    >
      {children}
    </g>
  );

  return (
    <figure className="instrument slope-instrument">
      <div className="slope-layout">
        <div className="slope-stage" dir="ltr">
          <svg viewBox="0 0 800 460" role="img" aria-label={t.diagramLabel}>
            <path className="ground" d="M0 390 H270 L320 310 L620 100 L800 86 V460 H0 Z" />
            <path className="strata" d="M0 425 C200 405 380 420 800 300 M180 460 C380 420 560 330 800 215" />
            <rect className="road" x="0" y="382" width="262" height="8" />
            <text className="road-label" x="130" y="372">
              {t.road}
            </text>

            {layer(
              "nails",
              [345, 385, 425, 465].map((x) => (
                <g key={x}>
                  <line x1={x} y1={faceY(x)} x2={x + 150} y2={faceY(x) + 42} />
                  <rect x={x - 6} y={faceY(x) - 7} width="9" height="14" />
                </g>
              ))
            )}
            {layer("shotcrete", <path d="M320 310 L500 184" />)}
            {layer(
              "weep",
              [365, 445].map((x) => (
                <g key={x}>
                  <line x1={x + 34} y1={faceY(x) - 6} x2={x - 16} y2={faceY(x) + 6} />
                  <circle cx={x - 26} cy={faceY(x) + 16} r="3.5" />
                  <circle cx={x - 31} cy={faceY(x) + 30} r="2.5" />
                </g>
              ))
            )}
            {layer(
              "mesh",
              <>
                <path
                  className="rocks"
                  d="M512 168 l16 -3 4 12 -15 6z M548 139 l13 -6 9 11 -12 8z M584 116 l15 -2 2 11 -14 3z"
                />
                <path d="M498 176 L512 156 L526 165 L540 137 L556 143 L570 118 L586 121 L600 96 L624 92" />
              </>
            )}
            {layer(
              "crest",
              <>
                <path d="M660 97 V116 H694 V94" />
                <path className="flow" d="M770 66 C740 72 716 76 690 88 m0 0 l14 -1 m-14 1 l8 -12" />
              </>
            )}
            {layer(
              "wall",
              <>
                <rect x="252" y="362" width="70" height="28" />
                <rect x="266" y="334" width="58" height="28" />
                <rect x="282" y="310" width="42" height="24" />
                <path
                  className="stones"
                  d="M262 376h8m12-6h9m10 9h8m-34-34h9m12 7h8m10-9h6m-24-30h8m9 6h6"
                />
              </>
            )}
          </svg>
        </div>

        <div className="slope-panel">
          <div className="measure-list" role="group" aria-label={t.measuresLabel}>
            {t.measures.map((measure) => (
              <button
                key={measure.id}
                type="button"
                aria-pressed={selected === measure.id}
                onClick={() => setSelected(measure.id)}
              >
                {measure.name}
              </button>
            ))}
          </div>
          <dl aria-live="polite">
            <dt>{t.doesLabel}</dt>
            <dd>{active.does}</dd>
            <dt>{t.suitsLabel}</dt>
            <dd>{active.suits}</dd>
          </dl>
        </div>
      </div>
      <figcaption>{t.disclaimer}</figcaption>
    </figure>
  );
}
