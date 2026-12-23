# Pratik Gupta — Portfolio

Personal portfolio built with **Next.js 16** (App Router, static export), **React 19**, and **Tailwind CSS 4**, styled with Bricolage Grotesque & Public Sans.

## Routes

- `/` — Editorial overview: hero with interactive project deck, Featured Projects, Research at Western, VTOL autonomy, Motor-Shield recognition, Experience timeline, Home lab & hardware, Photography, and Contact.
- `/projects` — Full archive of all projects with **All / Featured** filtering.
- `/projects/[slug]` — Statically generated case studies with markdown, Mermaid architecture diagrams, cover images, and previous/next project navigation.
- `/resume` — Dedicated résumé page with PDF download, new-tab link, and desktop viewer (`public/resume.pdf`).

## Local Development & Build

```bash
npm install
npm run dev      # Start dev server
npm run build    # Generate static export in out/
npm start        # Serve out/ locally on http://localhost:3000
npm run lint     # Run ESLint
```

GitHub Actions builds with `basePath: "/portfolio"` for GitHub Pages deployment (`next.config.ts`).

## Updating Content

All site content lives under `data/` (see [data/README.md](data/README.md) for full details):

- `data/portfolio.json` — Profile info, hero deck plates, narrative sections (research, VTOL, Motor-Shield, hardware, photography), and contact copy.
- `data/projects/<slug>/index.md` — Project case studies (supports GFM markdown and `mermaid` code fences). Set `featured: true` and `order` to surface a project on `/`.
- `data/experience/*.md` — Experience entries. Set `featured: true` and `order` to include on the homepage timeline.
- `data/blog/<slug>/index.md` — Optional notes; the **Notes** section and nav link appear automatically whenever posts are present.
- `public/resume.pdf` — Downloadable PDF résumé served at `/resume`.
