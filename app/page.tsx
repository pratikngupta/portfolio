import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import SamplerFan from "@/components/SamplerFan";
import ContactForm from "@/components/ContactForm";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getHomeData } from "@/lib/site-data";
import { getAllProjects } from "@/lib/projects";
import { getAllExperiences } from "@/lib/experience";
import { getAllPosts } from "@/lib/blog";
import "./home.css";

const stripLeadingH1 = (md: string) => md.replace(/^\s*#\s+[^\n]*\n+/, "");

export default function Home() {
  const data = getHomeData();
  const allProjects = getAllProjects();
  const allExperience = getAllExperiences();
  const posts = getAllPosts();
  const {
    plates,
    projects,
    experience,
    research,
    vtol,
    motorshield,
    hardware,
    photography,
    contact,
  } = data;

  return (
    <div className="home">
      <a className="skip-link" href="#top">
        Skip to content
      </a>

      <SiteHeader name={data.name} hasNotes={posts.length > 0} />

      <main>
        <section
          className="home-opening"
          id="top"
          data-signature
          data-own="fan of drawn work plates"
        >
          <div className="home-opening-copy">
            <h1 className="title ts-title">{data.name}</h1>
            <p className="context">{data.context}</p>
            <div className="home-action">
              <a className="ts-button" href="#contact">
                Get in touch
              </a>
              <Link className="text-link" href="/projects">
                Browse all {allProjects.length} projects →
              </Link>
            </div>
          </div>
          <SamplerFan plates={plates} />
        </section>

        <section className="piece" id="range" aria-labelledby="range-h">
          <h2 className="ts-title" id="range-h">
            Featured projects
          </h2>
          <p className="lede">
            {projects.length} selected builds across flight control, security
            research, ML, and cloud platforms. Select any project for the full
            case study.
          </p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Project</th>
                  <th scope="col">Role</th>
                  <th scope="col">Stack</th>
                  <th scope="col">Outcome</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.slug}>
                    <th scope="row">
                      <Link
                        className="project-row-title"
                        href={`/projects/${p.slug}`}
                      >
                        {p.title}
                      </Link>
                      <div className="project-row-links">
                        <Link href={`/projects/${p.slug}`}>Case study →</Link>
                        {p.link && p.link !== "#" && (
                          <a
                            href={p.link}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Live ↗
                          </a>
                        )}
                        {p.github && p.github !== "#" && (
                          <a
                            href={p.github}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Source ↗
                          </a>
                        )}
                      </div>
                    </th>
                    <td data-label="Role">{p.role}</td>
                    <td data-label="Stack">{p.stack}</td>
                    <td data-label="Outcome">{p.outcome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="section-cta">
            <Link className="ts-button" href="/projects">
              Browse all {allProjects.length} projects →
            </Link>
          </p>
        </section>

        <section className="piece" id="research" aria-labelledby="research-h">
          <div className="split">
            <div>
              <h2 className="ts-title" id="research-h">
                {research.heading}
              </h2>
              <p className="lede">{research.body}</p>
            </div>
            <div className="records">
              {research.bullets.map((b) => (
                <p key={b.title}>
                  <strong>{b.title}</strong>
                  <span>{b.detail}</span>
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="piece" id="vtol" aria-labelledby="vtol-h">
          <h2 className="ts-title" id="vtol-h">
            {vtol.heading}
          </h2>
          <p className="lede">{vtol.body}</p>
          <div className="detail-grid">
            {vtol.cards.map((card) => (
              <figure className="detail-card" key={card.title}>
                <figcaption>{card.title}</figcaption>
                <p>{card.detail}</p>
              </figure>
            ))}
          </div>
          <p className="fact">{vtol.fact}</p>
        </section>

        <section className="piece" id="recognition" aria-labelledby="ms-h">
          <div className="split">
            <div>
              <h2 className="ts-title" id="ms-h">
                {motorshield.heading}
              </h2>
              <p className="lede">{motorshield.body}</p>
              <p className="fact">{motorshield.fact}</p>
            </div>
            <blockquote className="award">
              <p>{motorshield.award}</p>
              <cite>{motorshield.awardCite}</cite>
            </blockquote>
          </div>
        </section>

        <section className="piece" id="experience" aria-labelledby="exp-h">
          <h2 className="ts-title" id="exp-h">
            Experience &amp; leadership
          </h2>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.title}>
                <p className="when">{e.when}</p>
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <details className="view-more">
            <summary className="ts-button">
              View all {allExperience.length} entries
            </summary>
            <div style={{ marginTop: "1.5rem" }}>
              {allExperience.map((e) => (
                <details className="archive-item" key={e.slug}>
                  <summary className="archive-summary">
                    <h3>
                      {e.title} — {e.company}
                    </h3>
                    {e.date && <span className="archive-meta">{e.date}</span>}
                  </summary>
                  <div className="archive-body">
                    {e.description && <p>{e.description}</p>}
                    {!!e.tags?.length && (
                      <ul className="tags">
                        {e.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    )}
                    {e.link && e.link !== "#" && (
                      <p className="archive-links">
                        <a
                          href={e.link}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Visit ↗
                        </a>
                      </p>
                    )}
                    <div className="prose">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {stripLeadingH1(e.content)}
                      </ReactMarkdown>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </details>
        </section>

        <section className="piece" id="hardware" aria-labelledby="hw-h">
          <h2 className="ts-title" id="hw-h">
            {hardware.heading}
          </h2>
          <p className="lede">{hardware.body}</p>
          <ul className="tags" aria-label="Home lab and hardware tools">
            {hardware.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </section>

        <section className="piece" id="photography" aria-labelledby="photo-h">
          <h2 className="ts-title" id="photo-h">
            {photography.heading}
          </h2>
          <p className="lede">{photography.body}</p>
          <div className="frames" aria-label="Photography frames">
            {photography.frames?.map((f) => (
              <figure key={f.href || f.alt}>
                <a
                  className="frame"
                  href={f.href || photography.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {f.src ? (
                    <img src={f.src} alt={f.alt} loading="lazy" />
                  ) : null}
                </a>
                <figcaption>{f.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p style={{ marginTop: "1.6rem" }}>
            <a
              className="text-link"
              href={photography.url || "#photography"}
              {...(photography.url
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              Photography portfolio ↗
            </a>
          </p>
        </section>

        {posts.length > 0 && (
          <section className="piece" id="notes" aria-labelledby="notes-h">
            <h2 className="ts-title" id="notes-h">
              Notes
            </h2>
            <p className="lede">{posts.length} notes, written as I go.</p>
            {posts.map((p) => (
              <details className="archive-item" key={p.slug}>
                <summary className="archive-summary">
                  <h3>{p.title}</h3>
                  {p.date && <span className="archive-meta">{p.date}</span>}
                </summary>
                <div className="archive-body">
                  {p.description && <p>{p.description}</p>}
                  <div className="prose">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {stripLeadingH1(p.content)}
                    </ReactMarkdown>
                  </div>
                </div>
              </details>
            ))}
          </section>
        )}

        <section className="piece" id="contact" aria-labelledby="contact-h">
          <h2 className="ts-title" id="contact-h">
            {contact.heading}
          </h2>
          <p className="lede">
            {contact.body.split(data.email)[0]}
            <a href={`mailto:${data.email}`}>{data.email}</a>
            {contact.body.split(data.email)[1] ?? ""}
          </p>
          <ContactForm
            email={data.email}
            defaultSubject={contact.subject}
            defaultDraft={contact.draft}
            defaultStatus={contact.status}
          />
          <p className="fact">
            Elsewhere:{" "}
            {data.social.map((s, i) => (
              <span key={s.name}>
                {i > 0 && " · "}
                <a href={s.url} rel="me">
                  {s.name}
                </a>
              </span>
            ))}
            {" · "}
            {data.location}
          </p>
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
