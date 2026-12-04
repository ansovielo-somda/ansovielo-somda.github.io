import type { Position } from "@/lib/types";
import { formatTimeframe } from "@/lib/timeframe";
import { LinkedName, OrganisationLine } from "@/components/ui/linked-name";
import { Section } from "@/components/ui/section";
import { DateLabel } from "@/components/ui/item-label";

function PositionItem({ position }: { position: Position }) {
  return (
    <li className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[minmax(0,1fr)_11rem] sm:gap-8">
      <div>
        <h3 className="font-serif text-xl font-semibold leading-snug sm:text-[1.4rem]">{position.role}</h3>
        <p className="mt-1 font-serif text-[1.0625rem] text-ink-soft">
          <OrganisationLine organisation={position.organisation} />
        </p>
        {position.project && (
          <p className="font-serif text-[1.0625rem] italic text-ink-soft">
            <LinkedName value={position.project} />
          </p>
        )}
      </div>
      <DateLabel className="order-first sm:order-none">{formatTimeframe(position.timeframe)}</DateLabel>
    </li>
  );
}

export function ExperienceSection({ experience }: { experience: Position[] }) {
  return (
    <Section id="experience">
      <ol className="border-t border-rule">
        {experience.map((position) => (
          <PositionItem key={`${position.role}-${position.organisation.name}`} position={position} />
        ))}
      </ol>
    </Section>
  );
}
