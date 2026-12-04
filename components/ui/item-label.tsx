import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const DATE_CLASS = "figure text-[0.8125rem] font-medium sm:pt-1.5 sm:text-right";

/** Date shown in the right-hand column of a list row. */
export function DateLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn(DATE_CLASS, "text-ink-soft", className)}>{children}</p>;
}

/** Small capitalised heading that names a group of items. */
export function GroupHeading({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h3 className={cn("label-wide text-accent-strong", className)}>
      {children}
    </h3>
  );
}
