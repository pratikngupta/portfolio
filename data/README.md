# Data folder — edit here, rebuild, site updates

The site (`app/page.tsx`, `app/projects/`, `app/resume/`) renders from this folder via `lib/site-data.ts`, `lib/projects.ts`, `lib/experience.ts`, and `lib/blog.ts` at build time. No portfolio content is hardcoded in `app/` or `components/`.

| File | Drives | Edit to change |
|---|---|---|
| `portfolio.json` | Name, email, location, intro, research / VTOL / Motor-Shield / hardware / photography / contact copy, hero deck display fields (`kicker` + `blurb`) | Profile and narrative text |
| `projects/<slug>/index.md` | Featured projects table, hero card role/stack/outcome, `/projects` archive, and `/projects/<slug>` case studies | A project's title, tags (stack), `role`, `outcome`, links, and full writeup |
| `experience/*.md` | Homepage timeline and full experience archive | A role's `when` label, title, description, and details |
| `blog/<slug>/index.md` | Optional **Notes** section on `/` (hidden automatically when empty) | Add technical notes or writeups |

## Rules

- **Hero deck plates** are listed in `portfolio.json` → `plates`, in display order.
  Each `project` must match a folder under `projects/` with `featured: true`.
  The card's role, stack (from `tags`), and outcome come from that project's
  frontmatter — the JSON only supplies the `kicker`, `blurb`, and optional `short` label.
- **Featured projects table** = every project with `featured: true`, sorted by `order`.
  Set `featured: false` (or omit it) to keep a project off the homepage while
  its `/projects/<slug>` case study and `/projects` archive card stay live.
- **Timeline** = every experience file with `featured: true`, sorted by
  `order`. Use `when` for the short display label (e.g. `"2026 — 2027"`, `"Now"`).
- **New project?** Add `projects/<slug>/index.md` with `title`, `tags`, `role`,
  `outcome`, `featured`, `order`, and rebuild. Markdown supports GFM and fenced
  `mermaid` code blocks.
- **Photography:** `portfolio.json` → `photography.frames` (`alt`/`caption`/`src`/`href`) renders the photo frames, and `photography.url` sets the external portfolio link.
- **After editing:** run `npm run build`. The build fails loudly if a plate points at
  a missing or non-featured project, so bad references never ship silently.
