import type { Metadata } from "next";
import Link from "next/link";
import { getAllProjects } from "@/lib/projects";
import { getHomeData } from "@/lib/site-data";
import { getAllPosts } from "@/lib/blog";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import ProjectsArchive from "@/components/ProjectsArchive";
import "../home.css";

export const metadata: Metadata = {
  title: "Projects — Pratik Gupta",
  description:
    "All engineering and research projects by Pratik Gupta across autonomous flight control, security research, machine learning, and cloud platforms.",
};

export default function ProjectsPage() {
  const data = getHomeData();
  const posts = getAllPosts();
  const allProjects = getAllProjects().sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    if (a.featured && b.featured) {
      return (a.order ?? 999) - (b.order ?? 999);
    }
    return (b.date ?? "").localeCompare(a.date ?? "");
  });

  const summaries = allProjects.map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description,
    tags: p.tags,
    date: p.date,
    role: p.role,
    outcome: p.outcome,
    featured: p.featured,
    link: p.link,
    github: p.github,
  }));

  return (
    <div className="home">
      <a className="skip-link" href="#projects-main">
        Skip to content
      </a>

      <SiteHeader name={data.name} hasNotes={posts.length > 0} onSubpage />

      <main id="projects-main">
        <section className="piece subpage-hero">
          <p className="breadcrumb">
            <Link href="/">← Home</Link>
          </p>
          <h1 className="ts-title subpage-title">All projects</h1>
          <p className="lede">
            {allProjects.length} builds across autonomous flight control,
            cybersecurity research, computer vision, and cloud infrastructure.
            Select any project for architecture notes and outcomes.
          </p>

          <ProjectsArchive projects={summaries} />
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
