import Link from "next/link";

const LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/blog", label: "Notes" },
  { href: "/resume", label: "Résumé" },
];

export default function SubHeader() {
  return (
    <header className="sub-header">
      <Link className="brand" href="/" aria-label="Pratik Gupta — back to home">
        PG
      </Link>
      <nav aria-label="Primary">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SubFooter() {
  return (
    <footer className="sub-footer">
      <p>
        <Link href="/">Pratik Gupta</Link> · London, Ontario
      </p>
      <p>
        <a href="mailto:pgupta85@uwo.ca">pgupta85@uwo.ca</a>
      </p>
    </footer>
  );
}
