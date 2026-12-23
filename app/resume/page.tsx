import { Download } from "lucide-react";
import DocSection from "@/components/DocSection";

export default function ResumePage() {
  return (
    <DocSection
      title="Résumé"
      sheetRef="resume.pdf"
      action={
        <a href="/resume.pdf" download className="ts-button">
          <Download className="size-4" strokeWidth={2.5} aria-hidden />
          Download PDF
        </a>
      }
    >
      <figure className="sub-plate">
        <iframe src="/resume.pdf" title="Résumé — Pratik Gupta" />
        <figcaption>Curriculum vitae — Pratik Gupta</figcaption>
      </figure>
      <p className="sub-lede">
        If the preview is blocked by your browser, use the download above.
      </p>
    </DocSection>
  );
}
