import type { ReactNode } from "react";
import { describeSection, type SectionId } from "@/lib/sections";
import { cn } from "@/lib/utils";

/** aside: a figure shown in the margin under the title on wide screens. */
type SectionProps = { id: SectionId; tone?: "light" | "dark"; aside?: ReactNode; children: ReactNode };

/** A numbered section with its title in the margin, like the sections of a working paper. */
export function Section({ id, tone = "light", aside, children }: SectionProps) {
  const { label, number } = describeSection(id);
  const isDark = tone === "dark";

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("py-12 sm:py-16", isDark && "surface-ink")}>
      <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:gap-8 sm:px-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
        <header className="lg:sticky lg:top-28 lg:self-start">
          <p aria-hidden="true" className={cn("figure text-sm font-semibold", isDark ? "text-accent-soft" : "text-accent-strong")}>
            {number}
          </p>
          <h2 id={`${id}-title`} className="mt-1 font-display text-[2.5rem] font-extrabold uppercase leading-[0.95] [font-stretch:75%] sm:text-5xl lg:text-[2.6rem]">
            {label}
          </h2>
          {aside && <div className="mt-5 lg:mt-8">{aside}</div>}
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
