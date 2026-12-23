import { cn } from "@/lib/utils";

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
    <section
      id={id}
      className={cn("border-t border-rule py-16 md:py-20", className)}
    >
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <h2 className="text-[28px] font-semibold tracking-tight md:text-[32px]">
          {title}
        </h2>
        <div className="flex items-baseline gap-4">
          {sheetRef && (
            <span className="font-mono text-[11px] tracking-[0.12em] text-annotation">
              {sheetRef}
            </span>
          )}
          {action}
        </div>
      </div>
      {children}
    </section>
  );
}