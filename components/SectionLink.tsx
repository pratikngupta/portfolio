import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SectionLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.12em] text-ink-2 hover:text-mark"
    >
      {children}
      <ArrowRight
        aria-hidden
        className="size-3.5 transition-transform group-hover:translate-x-0.5"
        strokeWidth={2.5}
      />
    </Link>
  );
}