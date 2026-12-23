import "./../app/sub.css";
import SubHeader, { SubFooter } from "@/components/SubHeader";

export default function DocSection({
  id,
  title,
  sheetRef,
  action,
  children,
  className,
}: {
  id?: string;
  title: string;
  sheetRef?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="sub">
      <SubHeader />
      <main id={id} className={`sub-main ${className ?? ""}`}>
        <div className="sub-head">
          <h1 className="sub-title">{title}</h1>
          <div style={{ display: "flex", alignItems: "baseline", gap: "1.5rem" }}>
            {sheetRef && <span className="sub-count">{sheetRef}</span>}
            {action}
          </div>
        </div>
        {children}
      </main>
      <SubFooter />
    </div>
  );
}
