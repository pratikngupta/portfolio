import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getHomeData } from "@/lib/site-data";
import { getAllPosts } from "@/lib/blog";
import "../home.css";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const resumeHref = `${BASE_PATH}/resume.pdf`;

export const metadata: Metadata = {
  title: "Résumé — Pratik Gupta",
  description:
    "Curriculum vitae and downloadable PDF résumé for Pratik Gupta — Software Engineer and MESc Researcher.",
};

export default function ResumePage() {
  const data = getHomeData();
  const posts = getAllPosts();

  return (
    <div className="home">
      <a className="skip-link" href="#resume-main">
        Skip to content
      </a>

      <SiteHeader name={data.name} hasNotes={posts.length > 0} onSubpage />

      <main id="resume-main">
        <section className="piece subpage-hero">
          <p className="breadcrumb">
            <Link href="/">← Home</Link>
          </p>
          <h1 className="ts-title subpage-title">Résumé</h1>
          <p className="lede">
            PDF version for recruiters and hiring teams.
          </p>

          <div className="resume-actions">
            <a className="ts-button" href={resumeHref} download>
              Download PDF
            </a>
            <a
              className="ts-button-secondary"
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open PDF in new tab ↗
            </a>
          </div>

          <figure className="resume-plate">
            <iframe src={resumeHref} title="Résumé — Pratik Gupta" />
            <figcaption>Curriculum vitae — {data.fullName}</figcaption>
          </figure>
        </section>
      </main>

      <SiteFooter
        fullName={data.fullName}
        location={data.location}
        email={data.email}
      />
    </div>
  );
}
