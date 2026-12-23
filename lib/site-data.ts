import portfolio from "@/data/portfolio.json";
import { getAllProjects } from "./projects";
import { getAllExperiences } from "./experience";
import type { Plate } from "@/components/SamplerFan";

export type { Plate };

export interface HomeProject {
  slug: string;
  title: string;
  role: string;
  stack: string;
  outcome: string;
  link?: string;
  github?: string;
}

export interface HomeExperience {
  when: string;
  title: string;
  detail: string;
}

export interface HomeData {
  name: string;
  fullName: string;
  email: string;
  location: string;
  context: string;
  social: Array<{ name: string; url: string }>;
  plates: Plate[];
  projects: HomeProject[];
  experience: HomeExperience[];
  research: typeof portfolio.research;
  vtol: typeof portfolio.vtol;
  motorshield: typeof portfolio.motorshield;
  hardware: typeof portfolio.hardware;
  photography: typeof portfolio.photography;
  contact: typeof portfolio.contact;
}

const byOrder = <T extends { order?: number }>(a: T, b: T) =>
  (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER);

/**
 * Homepage data, read from the data/ folder at build time:
 *   data/portfolio.json          — profile + narrative sections + fan display fields
 *   data/projects/<slug>/index.md — range table rows (featured + order) and fan role/stack/outcome
 *   data/experience/*.md          — timeline entries (featured + order, `when` label)
 * Edit any file under data/ and rebuild (`npm run build`) to update the site.
 */
export function getHomeData(): HomeData {
  const featuredProjects = getAllProjects()
    .filter((p) => p.featured === true)
    .sort(byOrder);

  const plates: Plate[] = portfolio.plates.map((entry) => {
    const project = featuredProjects.find((p) => p.slug === entry.project);
    if (!project) {
      throw new Error(
        `data/portfolio.json: plate references unknown or non-featured project "${entry.project}". ` +
          `Add data/projects/${entry.project}/index.md with featured: true.`,
      );
    }
    return {
      slug: project.slug,
      short: entry.short,
      name: project.title,
      kicker: entry.kicker,
      blurb: entry.blurb,
      role: project.role ?? "",
      stack: project.tags.join(" · "),
      outcome: project.outcome ?? project.description,
    };
  });

  const projects: HomeProject[] = featuredProjects.map((p) => ({
    slug: p.slug,
    title: p.title,
    role: p.role ?? "",
    stack: p.tags.join(", "),
    outcome: p.outcome ?? p.description,
    link: p.link,
    github: p.github,
  }));

  const experience: HomeExperience[] = getAllExperiences()
    .filter((e) => e.featured === true)
    .sort(byOrder)
    .map((e) => ({
      when: e.when ?? e.date,
      title: `${e.title}${e.company ? `, ${e.company}` : ""}`,
      detail: e.description,
    }));

  if (plates.length === 0 || projects.length === 0 || experience.length === 0) {
    throw new Error("data/: homepage needs featured plates, projects, and experience entries.");
  }

  return {
    name: portfolio.name,
    fullName: portfolio.fullName,
    email: portfolio.email,
    location: portfolio.location,
    context: portfolio.context,
    social: portfolio.social,
    plates,
    projects,
    experience,
    research: portfolio.research,
    vtol: portfolio.vtol,
    motorshield: portfolio.motorshield,
    hardware: portfolio.hardware,
    photography: portfolio.photography,
    contact: portfolio.contact,
  };
}
