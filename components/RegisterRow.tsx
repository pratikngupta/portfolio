import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function RegisterRow({
  id,
  n,
  title,
  meta,
  right,
  href,
  marker = false,
}: {
  id?: string;
  n?: string;
  title: string;
  meta?: string;
  right?: string;
  href?: string;
  marker?: boolean;
}) {
  const inner = (
    <>
      <span aria-hidden className="mt-2 shrink-0">
        {marker ? (
          <span className="block size-2 rounded-full bg-mark" />
        ) : n ? (
          <span className="font-mono text-[12px] text-annotation">{n}</span>
        ) : null}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="text-[17px] font-semibold leading-snug tracking-tight transition-colors group-hover:text-mark md:text-[18px]">
          {title}
        </h3>
        {meta && (
          <p className="mt-1 max-w-[62ch] text-[14.5px] leading-relaxed text-ink-2">
            {meta}
          </p>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-3 self-center">
        {right && (
          <span className="shrink-0 text-right font-mono text-[12px] tabular-nums tracking-wide text-annotation md:whitespace-nowrap">
            {right}
          </span>
        )}
        {href && (
          <ArrowUpRight
            aria-hidden
            className="size-4 text-annotation transition-colors group-hover:text-mark"
            strokeWidth={2}
          />
        )}
      </div>
    </>
  );

  const cls =
    "group flex w-full items-start gap-4 border-b border-rule px-1 py-5 transition-colors last:border-b-0 hover:bg-paper-deep/50 md:gap-5 md:px-2";

  if (href) {
    return (
      <Link id={id} href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return <div id={id} className={cls}>{inner}</div>;
}