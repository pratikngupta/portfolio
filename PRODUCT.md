# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Mixed audience, no single priority (confirmed):

- Recruiters and hiring managers skimming for 30–60 seconds: who Pratik is, what he has built, how to reach him.
- Technical peers and engineers reading deeply: architecture decisions, code quality, technical depth.
- Academic and research audience: the CUCAI 2023 publication, research direction, academic trajectory.
- **Actively job hunting** (confirmed from the LinkedIn profile he shared): "Open to Work — recruiters only", targeting Toronto, ON +1, on-site/hybrid/remote. The site is a live hiring artifact: availability and a contact path must be unmistakable.

## Product Purpose

Personal portfolio for Pratik Gupta — MESc student in Software Engineering at Western University (undergrad completed June 2026) and Technical Control Director at Western Aero Design — showcasing experience, projects, blog writing, and resume. He is actively open to work (recruiters only; Toronto + on-site/hybrid/remote), so the site doubles as a live hiring artifact. Confirmed success framing: **the site IS the portfolio piece** — the design and craft of the site is itself the demonstration of engineering ability and taste. Contact clicks, resume views, and outreach are secondary outcomes that follow from that.

## Positioning

"AI × robotics × cloud-native systems" (confirmed as the core claim): building resilient, high-performance systems at the intersection of machine learning, robotics, and cloud infrastructure. Evidence: autonomous VTOL mission systems (PX4, LoRa telemetry), predictive maintenance CNN/Transformer models, computer-vision analysis platforms, enterprise data-infrastructure modernization.

## Operating Context

- Deployed to GitHub Pages at `pratikngupta.github.io/portfolio` via GitHub Actions (Next.js `basePath` `/portfolio`).
- Content authored as markdown in `data/` (blog posts, experience entries, project pages) plus `data/portfolio.json` (about copy, social links).
- Contact channels (confirmed by the user in session): `pratikngupta@outlook.com`, `https://www.linkedin.com/in/pratikngupta/`, `https://github.com/pratikngupta`.
- Cross-linked from the GitHub profile README (`GITHUB_PROFILE_README.md`).
- Current truth source: Pratik's LinkedIn profile (`linkedin.com/in/pratikngupta`), shared in session. Where `data/` or `GITHUB_PROFILE_README.md` disagree with it, the profile wins pending his confirmation on the flagged items under Capabilities and Constraints.

## Capabilities and Constraints

Existing functionality, preserved through the redesign:

- Home (about, experience, projects), `/projects` + per-project pages, `/experience` + per-experience pages, `/blog` + per-post pages (markdown with front matter, mermaid support), `/resume`.
- Dark mode with system detection plus theme selector; SEO metadata; Vercel Analytics and Speed Insights.

Constraints:

- Must keep building and deploying to GitHub Pages under `basePath` `/portfolio` (static-compatible output).
- Content is product truth: numbers, awards, publication titles, and claims stay exactly as authored; the redesign wraps them, never inflates or rewrites them.
- Stack stays Next.js 16 / React 19 / Tailwind CSS 4 / Framer Motion unless the user decides otherwise.

Current facts (from the shared LinkedIn profile; fresher than `data/`):

- Current role: **Technical Control Director, Western Aero Design** (May 2026 – present); before that Lead Software Engineer (Sep 2025 – May 2026). SAE Aero Design (Tampa): 3rd Presentation, 4th Technical Design Report.
- **AI Engineer, Western Cyber Society** (Oct 2025 – May 2026): MotorShield predictive maintenance; **Representative Choice Award**, Canadian Tech Summit.
- **CO-OP Engineer, Ajinomoto Foods North America** (May 2024 – May 2025, Ontario CA): Python/Next.js data tools, packaging cost-reduction and TDC initiatives.
- **Western AI**: VP of Project (May 2023 – May 2024; 11 teams, completion 20%→80%); Software Engineer Developer (Oct 2022 – Jun 2023; BCI/EEG research, CSP + Stockwell transform + CNN).
- Paper: "Classifying Motor Imagery from Open Source Datasets", CUCAI Proceedings 2023, p. 54 (co-author).
- Education: MESc Software Engineering, Western (May 2026 – Sep 2028, in progress); Undergraduate Software Engineering, Western (Jul 2021 – Jun 2026). A third education entry exists on the profile but was not shown — do not fabricate it.
- Headline: "MESc student @ Western University | Technical Control Director @ Western Aero Design"; He/Him.

Resolved content decisions (confirmed by the user this session — these supersede the site's current copy and `GITHUB_PROFILE_README.md`):

1. MotorShield award ships as **"Representative Choice Award"** (LinkedIn wording; the site/README's "Industry Choice Award" is stale).
2. Ajinomoto claim **softened to unquantified**: packaging cost-reduction and Total Delivered Cost (TDC) initiatives, data tools — **no $150K figure** anywhere.
3. Canada Basketball capstone **moves to projects**: the CourtSense project entry stands and absorbs the capstone's specific details (RF-DETR, SAM 2, ByteTrack, homography 2D→3D court positions, millisecond OCR clock sync, Next.js/Tailwind/Docker platform with Momentum Metrics); the standalone Canada Basketball experience entry is removed.
4. Org name: **"Western Aero Design"** (his own headline wording; LinkedIn's org entry "Western Aerospace Team" is noted, not shipped).
5. Project set: the site's five (CourtSense, game database, home server, recommendation system, superhero search) **plus Packaging Data Management System** (Ajinomoto: REST API extraction from Excel, MySQL, Next.js dashboard, cost-metric visualization) = six project entries.

## Brand Commitments

- Fixed identity: name "Pratik Gupta", handle `pratikngupta`, the contact channels above.
- Visual identity is **open**: the user explicitly chose a bold replacement world ("surprise me"). The incumbent terminal/hacker aesthetic (dark `#0c0c0c`, sky-blue accent, Monaspace type, terminal animations, Neofetch, particles) is evidence and anti-reference — **not** a commitment to preserve. No pinned eras, materials, fonts, or palettes.

## Evidence on Hand

- `data/portfolio.json` — about copy, social links.
- `data/experience/*.md` — five entries: Western Aero Design (Technical Control Director, VTOL), MotorShield / Western Cyber Society (AI Engineer), Ajinomoto Foods (CO-OP Engineer), Western AI (Developer; VP). The Canada Basketball capstone is merged into the CourtSense project.
- `data/projects/*/index.md` — six projects: CourtSense / 3x3 basketball analysis, Packaging Data Management System, game database, home server infrastructure, purchase recommendation system, superhero search.
- `data/blog/` — two posts (hello-world, welcome); `data/archive/we-bots.md`.
- `GITHUB_PROFILE_README.md` highlights: Industry Choice Award, Canadian Tech Summit (Motorshield); 3rd place Presentation and 4th place Technical Report, SAE Aero Design 2026 (Tampa FL); published at CUCAI 2023 ("Classifying Motor Imagery from Open-Source Datasets"); $150,000+ annual savings identified at Ajinomoto Foods; Dean's Honors List; Western University Distinction Scholarship (top 10%).
- LinkedIn profile snapshot (shared in session): current titles and dates, education, award wording, Ajinomoto and Western AI bullets, Homelab project, Open-to-Work status — the freshest source.
- Absences, stated so nothing gets fabricated: no testimonials, no press coverage, no user metrics beyond the figures above; the profile's third education entry was not shown.

## Product Principles

1. **Craft is the claim.** The site's design quality is itself evidence of engineering ability — every detail finished, nothing loose.
2. **Depth at every layer.** A recruiter skims the surface in 30 seconds; an engineer drills into architecture and code; an academic finds the research. Mixed audience with no priority: serve all three without over-committing to one.
3. **Truth over polish.** Facts, figures, awards, and citations stay exactly as authored.
4. **Ship-compatible.** Every design decision survives the GitHub Pages constraint (static-compatible output, `basePath` `/portfolio`).