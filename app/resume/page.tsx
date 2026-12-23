import { Download } from "lucide-react";
import DocSection from "@/components/DocSection";

export default function ResumePage() {
  return (
    <DocSection
      title="MANIFEST"
      sheetRef="resume.pdf"
      action={
        <a
          href="/resume.pdf"
          download
          className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.12em] text-ink-2 hover:text-mark"
        >
          <Download className="size-3.5" strokeWidth={2.5} />
          DOWNLOAD PDF
        </a>
      }
    >
      <figure className="plate">
        <iframe
          src="/resume.pdf"
          title="Résumé — Pratik Gupta"
          className="h-[70vh] w-full md:h-[85vh]"
        />
        <figcaption className="plate-caption">
          FIG. 1 — CURRICULUM VITAE · REFLECTS THE DOCUMENT RECORD ABOVE
        </figcaption>
      </figure>
      <p className="mt-4 max-w-[68ch] text-[14px] leading-relaxed text-ink-2">
        If the preview is blocked by your browser, use the download above.
      </p>
    </DocSection>
  );
}