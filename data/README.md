# Data folder — edit here, rebuild, site updates

The homepage (`app/page.tsx`) renders only from this folder via `lib/site-data.ts`
at build time. No content is hardcoded in `app/` or `components/`.

| File | Drives | Edit to change |
|---|---|---|
| `portfolio.json` | Name, email, location, intro, research / VTOL / Motor-Shield / hardware / photography / contact copy, fan display fields (kicker + blurb) | Profile and narrative text |
| `projects/<slug>/index.md` | Range table + fan card role/stack/outcome | A project's title, tags (stack), `role`, `outcome` |
| `experience/*.md` | Timeline | A role's `when` label, title, description |

## Rules

- **Fan plates** are listed in `portfolio.json` → `plates`, in display order.
  Each `project` must match a folder under `projects/` with `featured: true`.
  The card's role, stack (from `tags`), and outcome come from that project's
  frontmatter — the JSON only supplies the `kicker` and `blurb`.
- **Range table** = every project with `featured: true`, sorted by `order`.
  Set `featured: false` (or omit it) to keep a project off the homepage while
  its detail page stays live.
- **Timeline** = every experience file with `featured: true`, sorted by
  `order`. Use `when` for the short display label (e.g. `"2026 — 2027"`, `"Now"`).
- New project? Add `projects/<slug>/index.md` with `title`, `tags`, `role`,
  `outcome`, `featured`, `order`, then reference its slug in `portfolio.json`.
- `portfolio.json` → `photography.url`: empty string keeps the placeholder; `photography.frames` (alt/caption/src/href) renders the photo frames — add or swap entries to change them
  link (marked `data-needs`); set it to the real URL to activate it.
- After editing: `npm run build`. The build fails loudly if a plate points at
  a missing or non-featured project, so bad references never ship silently.
