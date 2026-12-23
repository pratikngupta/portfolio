"use client";

import { useState } from "react";
import Link from "next/link";

export type Plate = {
  slug: string;
  short?: string;
  name: string;
  kicker: string;
  blurb: string;
  role: string;
  stack: string;
  outcome: string;
};

// Kept tight enough that rotated side plates stay inside the fan on phones.
const OFFSETS: Record<number, string> = {
  [-2]: "translate(-14%, -5%) rotate(-12deg) scale(0.76)",
  [-1]: "translate(-8%, -3%) rotate(-6deg) scale(0.9)",
  1: "translate(8%, -3%) rotate(6deg) scale(0.9)",
  2: "translate(14%, -5%) rotate(12deg) scale(0.76)",
};

export default function SamplerFan({ plates }: { plates: Plate[] }) {
  const [selected, setSelected] = useState(0);
  const active = plates[selected];

  return (
    <div className="home-fan-wrap">
      <div className="home-fan" aria-label="Selected work">
        {plates.map((p, i) => (
          <article
            key={p.slug}
            className="home-plate"
            style={{
              transform: OFFSETS[i - selected] ?? "none",
              zIndex:
                i === selected
                  ? 2
                  : i === selected - 1 || i === selected + 1
                    ? 1
                    : 0,
            }}
            onClick={() => setSelected(i)}
          >
            <h2>{p.short ?? p.name}</h2>
            <p className="home-plate-blurb">{p.blurb}</p>
            <div className="home-plate-meta">
              <p className="home-plate-role">
                <span>{p.kicker}</span> · {p.role}
              </p>
              <p className="home-plate-stack">{p.stack}</p>
              <p className="home-plate-outcome">{p.outcome}</p>
              {i === selected && (
                <p className="home-plate-cta">
                  <Link
                    href={`/projects/${p.slug}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    Read case study →
                  </Link>
                </p>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="home-pills" role="group" aria-label="Choose a project">
        {plates.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            aria-pressed={i === selected}
            onClick={() => setSelected(i)}
          >
            {p.short ?? p.name}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {active.name} — {active.role}. {active.outcome}
      </p>
    </div>
  );
}
