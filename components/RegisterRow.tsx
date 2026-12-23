import Link from "next/link";

export default function RegisterRow({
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
      {n && !marker && <span className="sub-row-n" aria-hidden>{n}</span>}
      <div className="sub-row-body">
        <h2>{title}</h2>
        {meta && <p>{meta}</p>}
      </div>
      <div className="sub-row-right">
        {right && <span>{right}</span>}
        {href && <span className="sub-row-arrow" aria-hidden> ↗</span>}
      </div>
    </>
  );
  if (href) return <Link href={href} className="sub-row">{inner}</Link>;
  return <div className="sub-row">{inner}</div>;
}
