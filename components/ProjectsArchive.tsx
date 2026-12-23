"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export interface ProjectSummary {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  date?: string;
  role?: string;
  outcome?: string;
  featured?: boolean;
  link?: string;
  github?: string;
}

export default function ProjectsArchive({
  projects,
}: {
  projects: ProjectSummary[];
}) {
  const [filter, setFilter] = useState<"all" | "featured">("all");

  const visible = useMemo(() => {
    if (filter === "featured") {
      return projects.filter((p) => p.featured);
    }
    return projects;
  }, [filter, projects]);

  const featuredCount = useMemo(
    () => projects.filter((p) => p.featured).length,
    [projects],
  );

  return (
    <>
      <div
        className="archive-filters"
        role="group"
        aria-label="Filter projects"
      >
        <button
          type="button"
          aria-pressed={filter === "all"}
          onClick={() => setFilter("all")}
        >
          All ({projects.length})
        </button>
        <button
          type="button"
          aria-pressed={filter === "featured"}
          onClick={() => setFilter("featured")}
        >
          Featured ({featuredCount})
        </button>
      </div>

      <ol className="project-grid">
        {visible.map((p) => (
          <li className="project-card" key={p.slug}>
            <div className="project-card-top">
              {p.role && <span className="project-card-role">{p.role}</span>}
              {p.date && <span className="project-card-date">{p.date.slice(0, 4)}</span>}
            </div>
            <h2>
              <Link href={`/projects/${p.slug}`}>{p.title}</Link>
            </h2>
            <p className="project-card-desc">{p.outcome || p.description}</p>
            {!!p.tags.length && (
              <ul className="tags project-card-tags">
                {p.tags.slice(0, 5).map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}
            <div className="project-card-actions">
              <Link className="text-link" href={`/projects/${p.slug}`}>
                Read case study →
              </Link>
              {p.github && p.github !== "#" && (
                <a
                  className="project-ext-link"
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source ↗
                </a>
              )}
              {p.link && p.link !== "#" && (
                <a
                  className="project-ext-link"
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live ↗
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
