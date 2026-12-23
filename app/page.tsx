import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import SamplerFan from "@/components/SamplerFan";
import Mermaid from "@/components/Mermaid";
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
  const { plates, projects, experience, photography, contact } = data;

  return (
    <div className="home">
      <a className="skip-link" href="#top">Skip to content</a>

      <header className="home-header">
        <a className="brand" href="#top" aria-label={`${data.name} — back to top`}>PG</a>
        <nav aria-label="Primary">
          <a href="#range">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#photography">Photography</a>
          <a href="#notes">Notes</a>
          <a href="#resume">Résumé</a>
          <a href="#contact">Get in touch</a>
        </nav>
      </header>

      <main>
        <section className="home-opening" id="top" data-signature data-own="fan of drawn work plates">
          <h1 className="title ts-title">{data.name}</h1>
          <p className="context">{data.context}</p>
          <SamplerFan plates={plates} />
          <div className="home-action">
            <a className="ts-button" href="#contact">Get in touch</a>
            <a className="text-link" href="#range">Browse all six projects</a>
          </div>
        </section>

        <section className="piece" id="range" aria-labelledby="range-h">
          <h2 className="ts-title" id="range-h">All {projects.length} projects</h2>
          <p className="lede">{projects.length} projects, each with its own stack and proof it worked.</p>
          <div className="table-wrap">
            <table>
              <thead><tr><th scope="col">Project</th><th scope="col">Role</th><th scope="col">Stack</th><th scope="col">Outcome</th></tr></thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.title}>
                    <th scope="row">{p.title}</th><td>{p.role}</td><td>{p.stack}</td><td>{p.outcome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        <details className="view-more">
          <summary className="ts-button">View more — all {allProjects.length} projects</summary>
          <div style={{ marginTop: "1.5rem" }}>
            {allProjects.map((p) => (
              <details className="archive-item" key={p.slug}>
                <summary className="archive-summary">
                  <h3>{p.title}</h3>
                  {p.date && <span className="archive-meta">{p.date}</span>}
                </summary>
                <div className="archive-body">
                  {p.description && <p>{p.description}</p>}
                  {!!p.tags?.length && <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>}
                  {(p.link && p.link !== "#") || (p.github && p.github !== "#") ? (
                    <p className="archive-links">
                      {p.link && p.link !== "#" && <a href={p.link} target="_blank" rel="noopener noreferrer">Live ↗</a>}
                      {p.github && p.github !== "#" && <a href={p.github} target="_blank" rel="noopener noreferrer">Source ↗</a>}
                    </p>
                  ) : null}
                  {p.coverImage && (
                    <figure className="archive-cover">
                      <Image src={p.coverImage} alt={`${p.title} interface`} width={1911} height={1265} sizes="(max-width: 1240px) 100vw, 1240px" />
                      <figcaption>{p.title}</figcaption>
                    </figure>
                  )}
                  <div className="prose">
                    <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
                      code({ className, children }) {
                        const match = /language-(\w+)/.exec(className || "");
                        if (match?.[1] === "mermaid") return <Mermaid chart={String(children).replace(/\n$/, "")} />;
                        return <code className={className}>{children}</code>;
                      },
                    }}>{stripLeadingH1(p.content)}</ReactMarkdown>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </details>
        </section>

        <section className="piece" id="experience" aria-labelledby="exp-h">
          <h2 className="ts-title" id="exp-h">Experience &amp; leadership</h2>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.title}>
                <p className="when">{e.when}</p>
                <div><h3>{e.title}</h3><p>{e.detail}</p></div>
              </li>
            ))}
          </ol>
        <details className="view-more">
          <summary className="ts-button">View more — all {allExperience.length} entries</summary>
          <div style={{ marginTop: "1.5rem" }}>
            {allExperience.map((e) => (
              <details className="archive-item" key={e.slug}>
                <summary className="archive-summary">
                  <h3>{e.title} — {e.company}</h3>
                  {e.date && <span className="archive-meta">{e.date}</span>}
                </summary>
                <div className="archive-body">
                  {e.description && <p>{e.description}</p>}
                  {!!e.tags?.length && <ul className="tags">{e.tags.map((t) => <li key={t}>{t}</li>)}</ul>}
                  {e.link && e.link !== "#" && <p className="archive-links"><a href={e.link} target="_blank" rel="noopener noreferrer">Visit ↗</a></p>}
                  <div className="prose"><ReactMarkdown remarkPlugins={[remarkGfm]}>{stripLeadingH1(e.content)}</ReactMarkdown></div>
                </div>
              </details>
            ))}
          </div>
        </details>
      </section>

        <section className="piece" id="contact" aria-labelledby="contact-h">
          <h2 className="ts-title" id="contact-h">{contact.heading}</h2>
          <p className="lede">
            {contact.body.split(data.email)[0]}
            <a href={`mailto:${data.email}`}>{data.email}</a>
            {contact.body.split(data.email)[1] ?? ""}
          </p>
          <form className="draft" id="draft-form" action={`mailto:${data.email}`} method="post" encType="text/plain">
            <label htmlFor="draft-subject">Subject</label>
            <input id="draft-subject" name="subject" type="text" autoComplete="subject" inputMode="text" defaultValue={contact.subject} />
            <label htmlFor="draft-body">Message</label>
            <textarea id="draft-body" name="body" rows={5} inputMode="text" defaultValue={contact.draft} />
            <button className="ts-button" type="submit">Email {data.email}</button>
            <p className="form-status" id="form-status" aria-live="polite">{contact.status}</p>
          </form>
          <p className="fact">
            Elsewhere:{" "}
            {data.social.map((s, i) => (
              <span key={s.name}>
                {i > 0 && " · "}
                <a href={s.url} rel="me">{s.name}</a>
              </span>
            ))}
            {" · "}{data.location}
          </p>
        </section>

        <section className="piece" id="photography" aria-labelledby="photo-h">
          <h2 className="ts-title" id="photo-h">{photography.heading}</h2>
          <p className="lede">{photography.body}</p>
          <div className="frames" aria-label="Photography frames">
            {photography.frames?.map((f) => (
              <figure key={f.href || f.alt}>
                <a className="frame" href={f.href || photography.url} target="_blank" rel="noopener noreferrer">
                  {f.src ? <img src={f.src} alt={f.alt} loading="lazy" /> : null}
                </a>
                <figcaption>{f.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p style={{ marginTop: "1.6rem" }}>
            <a className="text-link" href={photography.url || "#photography"} {...(photography.url ? { target: "_blank", rel: "noopener noreferrer" } : { "data-needs": "photography portfolio URL" })}>Photography portfolio ↗</a>
          </p>
        </section>

        <section className="piece" id="notes" aria-labelledby="notes-h">
          <h2 className="ts-title" id="notes-h">Notes</h2>
          <p className="lede">{posts.length} notes, written as I go.</p>
          {posts.map((p) => (
            <details className="archive-item" key={p.slug}>
              <summary className="archive-summary">
                <h3>{p.title}</h3>
                {p.date && <span className="archive-meta">{p.date}</span>}
              </summary>
              <div className="archive-body">
                {p.description && <p>{p.description}</p>}
                <div className="prose"><ReactMarkdown remarkPlugins={[remarkGfm]}>{stripLeadingH1(p.content)}</ReactMarkdown></div>
              </div>
            </details>
          ))}
        </section>

        <section className="piece" id="resume" aria-labelledby="resume-h">
          <h2 className="ts-title" id="resume-h">Résumé</h2>
          <p className="lede">The one-page version, for recruiters who prefer PDFs.</p>
          <p style={{ marginTop: "1.25rem" }}><a className="ts-button" href="/resume.pdf" download>Download PDF</a></p>
          <figure className="resume-plate">
            <iframe src="/resume.pdf" title="Résumé — Pratik Gupta" />
            <figcaption>Curriculum vitae — Pratik Gupta</figcaption>
          </figure>
        </section>

      </main>

      <footer>
        <p>{data.fullName} · {data.location} · <a href={`mailto:${data.email}`}>{data.email}</a></p>
        <p>Type: Bricolage Grotesque &amp; Public Sans (OFL).</p>
      </footer>
    </div>
  );
}
