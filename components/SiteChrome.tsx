import Link from "next/link";

interface SiteHeaderProps {
  name: string;
  hasNotes?: boolean;
  onSubpage?: boolean;
}

export function SiteHeader({
  name,
  hasNotes = false,
  onSubpage = false,
}: SiteHeaderProps) {
  const prefix = onSubpage ? "/" : "";

  return (
    <header className="home-header">
      <Link
        className="brand"
        href="/"
        aria-label={`${name} — back to home`}
      >
        PG
      </Link>
      <nav aria-label="Primary">
        <Link href="/projects">Projects</Link>
        <Link href={`${prefix}#research`}>Research</Link>
        <Link href={`${prefix}#experience`}>Experience</Link>
        <Link href={`${prefix}#photography`}>Photography</Link>
        {hasNotes && <Link href={`${prefix}#notes`}>Notes</Link>}
        <Link href="/resume">Résumé</Link>
        <Link href={`${prefix}#contact`}>Get in touch</Link>
      </nav>
    </header>
  );
}

interface SiteFooterProps {
  fullName: string;
  location: string;
  email: string;
}

export function SiteFooter({ fullName, location, email }: SiteFooterProps) {
  return (
    <footer>
      <p>
        {fullName} · {location} · <a href={`mailto:${email}`}>{email}</a>
      </p>
      <p>Type: Bricolage Grotesque &amp; Public Sans (OFL).</p>
    </footer>
  );
}
