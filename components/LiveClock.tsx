"use client";

import { useEffect, useState } from "react";

/** Live local time for the nav, in the manner of a mission-control readout. */
export default function LiveClock() {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-CA", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "America/Toronto",
      }).format(new Date());
    const tick = () => setNow(fmt());
    const raf = requestAnimationFrame(tick);
    const id = window.setInterval(tick, 30_000);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(id);
    };
  }, []);

  return (
    <span className="hidden items-center px-4 font-mono text-[11px] tracking-[0.12em] text-white/50 lg:flex">
      TORONTO · {now ?? "--:--"} ET
    </span>
  );
}