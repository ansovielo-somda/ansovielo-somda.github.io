import type { ReactNode } from "react";
import { sectionLabel, type SectionId } from "@/lib/sections";
import { cn } from "@/lib/utils";

type Surface = "paper" | "blue" | "sage";

/** The page itself is paper, so a paper section needs no background of its own. */
const SURFACE_CLASS: Record<Surface, string> = { paper: "", blue: "bg-blue", sage: "bg-sage" };

/** aside: a figure shown in the margin under the title on wide screens. */
type SectionProps = { id: SectionId; surface?: Surface; aside?: ReactNode; children: ReactNode };

/** A section with its title in the margin, like the sections of a working paper. */
export function Section({ id, surface = "paper", aside, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("py-12 sm:py-16", SURFACE_CLASS[surface])}>
      <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:gap-8 sm:px-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
        <header className="lg:sticky lg:top-28 lg:self-start">
          <h2 id={`${id}-title`} className="font-serif text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.01em] sm:text-[2.6rem] lg:text-[2.4rem]">
            {sectionLabel(id)}
          </h2>
          {aside && <div className="mt-5 lg:mt-8">{aside}</div>}
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
