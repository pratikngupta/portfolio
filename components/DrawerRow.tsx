import { ArrowUpRight } from "lucide-react";

/**
 * A ledger row that expands in place (native <details> — no client JS, fully
 * accessible). The summary keeps the standard row anatomy; the open panel
 * carries the supporting detail (stack chips) and a link to the full entry.
 */
export default function DrawerRow({
  id,
  n,
  marker = false,
  title,
  meta,
  right,
  chips,
  href,
}: {
  id?: string;
  n?: string;
  marker?: boolean;
  title: string;
  meta?: string;
  right?: string;
  chips?: string[];
  href?: string;
}) {
  const expandable = Boolean((chips && chips.length) || href);

  if (!expandable) {
    return (
      <div
        id={id}
        className="flex w-full items-start gap-4 border-b border-rule px-1 py-5 last:border-b-0 md:gap-5 md:px-2"
      >
        <span aria-hidden className="mt-2 shrink-0">
          {marker ? (
            <span className="block size-2 rounded-full bg-mark" />
          ) : n ? (
            <span className="font-mono text-[12px] text-annotation">{n}</span>
          ) : null}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-[17px] font-semibold leading-snug tracking-tight md:text-[18px]">
            {title}
          </h3>
          {meta && (
            <p className="mt-1 max-w-[62ch] text-[14.5px] leading-relaxed text-ink-2">
              {meta}
            </p>
          )}
        </div>
        {right && (
          <span className="shrink-0 self-center text-right font-mono text-[12px] tabular-nums tracking-wide text-annotation md:whitespace-nowrap">
            {right}
          </span>
        )}
      </div>
    );
  }

  return (
    <details id={id} className="group border-b border-rule last:border-b-0">
      <summary className="flex w-full cursor-pointer list-none items-start gap-4 px-1 py-5 transition-colors hover:bg-paper-deep/50 md:gap-5 md:px-2 [&::-webkit-details-marker]:hidden">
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
          <ArrowUpRight
            aria-hidden
            className="size-4 text-annotation transition-transform group-open:rotate-90 group-hover:text-mark"
            strokeWidth={2}
          />
        </div>
      </summary>

      <div className="mx-1 mb-5 border border-rule bg-paper-deep/40 px-4 py-3 md:mx-2">
        {chips && chips.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {chips.map((c) => (
              <span
                key={c}
                className="border border-rule bg-paper px-2 py-0.5 font-mono text-[10.5px] tracking-wide text-ink-2"
              >
                {c}
              </span>
            ))}
          </div>
        )}
        {href && (
          <a
            href={href}
            className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink transition-colors hover:text-mark"
          >
            Open full entry
            <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={2} />
          </a>
        )}
      </div>
    </details>
  );
}