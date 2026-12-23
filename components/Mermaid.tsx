"use client";

import React, { useEffect, useRef } from "react";
import mermaid from "mermaid";
import DOMPurify from "dompurify";

interface MermaidProps {
  chart: string;
}

const Mermaid: React.FC<MermaidProps> = ({ chart }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    // Document-world diagrams: a printed plate — ink lines on white stock,
    // legible on both paper and carbon sheets.
    mermaid.initialize({
      startOnLoad: false,
      theme: "neutral",
      securityLevel: "loose",
      fontFamily: "Public Sans, system-ui, sans-serif",
      flowchart: {
        curve: "basis",
        padding: 20,
      },
    });

    const renderChart = async () => {
      try {
        const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
        const { svg } = await mermaid.render(id, chart);
        const clean = DOMPurify.sanitize(svg, {
          USE_PROFILES: { svg: true, svgFilters: true },
        });
        // Parse to a node (no script execution) and swap it in — no innerHTML.
        const doc = new DOMParser().parseFromString(clean, "image/svg+xml");
        const svgNode = document.importNode(doc.documentElement, true);
        if (!cancelled && containerRef.current) {
          containerRef.current.replaceChildren(svgNode);
        }
      } catch (error) {
        console.error("Mermaid render error:", error);
        if (!cancelled && containerRef.current) {
          const msg = document.createElement("p");
          msg.setAttribute("style", "color:#d0342c");
          msg.textContent = "Failed to render diagram";
          containerRef.current.replaceChildren(msg);
        }
      }
    };

    renderChart();

    return () => {
      cancelled = true;
    };
  }, [chart]);

  return (
    <div
      className="my-8 w-full overflow-x-auto rounded-xl p-6"
      style={{ border: "1px solid var(--home-line)", background: "var(--home-paper)" }}
    >
      <div
        ref={containerRef}
        className="mermaid flex min-w-[600px] justify-center"
      />
    </div>
  );
};

export default Mermaid;