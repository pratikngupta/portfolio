"use client";

import { useEffect, useRef, useState } from "react";

export type Plate = {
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
  [-2]: "translate(-19%, -9%) rotate(-20deg) scale(0.66)",
  [-1]: "translate(-12%, -6%) rotate(-11deg) scale(0.85)",
  1: "translate(12%, -6%) rotate(11deg) scale(0.85)",
  2: "translate(19%, -9%) rotate(20deg) scale(0.66)",
};

export default function SamplerFan({ plates }: { plates: Plate[] }) {
  const [selected, setSelected] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const manualRef = useRef<{ y: number } | null>(null);
  const active = plates[selected];

  const pick = (i: number) => {
    manualRef.current = { y: window.scrollY };
    setSelected(i);
  };

  // Scroll flips the deck: as the opening scrolls away, the front card
  // advances through the plates; scrolling back up reverses it. A pill or
  // plate click takes over until the page scrolls 120px away from the click.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrapRef.current;
      if (!el) return;
      if (manualRef.current && Math.abs(window.scrollY - manualRef.current.y) < 120) return;
      manualRef.current = null;
      const opening = el.closest(".home-opening");
      if (!opening) return;
      const rect = opening.getBoundingClientRect();
      const openingTop = rect.top + window.scrollY;
      const progress = Math.min(1, Math.max(0, (window.scrollY - openingTop) / (rect.height * 0.55)));
      setSelected(Math.min(plates.length - 1, Math.floor(progress * plates.length)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [plates.length]);

  return (
    <div className="home-fan-wrap" ref={wrapRef}>
      <div className="home-fan" aria-label="Selected work">
        {plates.map((p, i) => (
          <article
            key={p.name}
            className="home-plate"
            style={{
              transform: OFFSETS[i - selected] ?? "none",
              zIndex: i === selected ? 1 : 0,
            }}
            onClick={() => pick(i)}
          >
            <p className="home-plate-k">{p.kicker}</p>
            <h2>{p.name}</h2>
            <p>{p.blurb}</p>
            <div className="home-plate-meta">
              <p className="home-plate-role">{p.role}</p>
              <p className="home-plate-stack">{p.stack}</p>
              <p className="home-plate-outcome">{p.outcome}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="home-pills" role="group" aria-label="Choose a work">
        {plates.map((p, i) => (
          <button
            key={p.name}
            type="button"
            aria-pressed={i === selected}
            onClick={() => pick(i)}
          >
            {p.short ?? p.name}
          </button>
        ))}
      </div>

      <p className="home-choice" aria-live="polite">
        <strong>{active.name}</strong>
        <span>
          {" "}
          — {active.role}. {active.stack}. {active.outcome}
        </span>
      </p>
    </div>
  );
}
