import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type LabeledValueProps = { label: string; value: ReactNode; isFigure?: boolean };

/** A wide capitalised label beside its value, inside a <dl>. Figures use the mono face. */
export function LabeledValue({ label, value, isFigure }: LabeledValueProps) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2">
      <dt className="label-wide text-ink-soft">{label}</dt>
      <dd className={cn("text-base font-semibold text-ink", isFigure ? "figure" : "font-display")}>{value}</dd>
    </div>
  );
}
