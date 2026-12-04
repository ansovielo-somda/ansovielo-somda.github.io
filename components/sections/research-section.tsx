import { Award } from "lucide-react";
import type { ResearchGroup, ResearchWork } from "@/lib/types";
import { formatTimeframe } from "@/lib/timeframe";
import { Section } from "@/components/ui/section";
import { DateLabel, GroupHeading } from "@/components/ui/item-label";
import { LinkedName, LinkedNameList } from "@/components/ui/linked-name";
import { LabeledValue } from "@/components/ui/labeled-value";

function Coauthors({ coauthors }: { coauthors: ResearchWork["coauthors"] }) {
  if (!coauthors) return null;
  return (
    <p className="mt-1.5 font-serif text-[1.0625rem] text-ink-soft">
      With <LinkedNameList names={coauthors} />
    </p>
  );
}

function Supervisors({ supervisors }: { supervisors: ResearchWork["supervisors"] }) {
  if (!supervisors) return null;
  return (
    <dl className="mt-2">
      <LabeledValue label="Supervisors" value={<LinkedNameList names={supervisors} />} />
    </dl>
  );
}

function Abstract({ text }: { text: string }) {
  return (
    <details className="group mt-3 max-w-[65ch]">
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-display text-sm font-semibold text-accent-strong [&::-webkit-details-marker]:hidden">
        <span aria-hidden="true" className="figure inline-block transition-transform duration-200 group-open:rotate-90">
          ›
        </span>
        Abstract
      </summary>
      <p className="mt-1 font-serif text-[1.0625rem] leading-relaxed text-ink-soft">{text}</p>
    </details>
  );
}

function ResearchEntry({ work }: { work: ResearchWork }) {
  return (
    <article className="grid gap-1.5 py-5 sm:grid-cols-[minmax(0,1fr)_9rem] sm:gap-8">
      <div>
        <h4 className="text-pretty font-serif text-xl font-semibold leading-snug sm:text-[1.4rem] sm:leading-snug">{work.title}</h4>
        <p className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-serif text-[1.0625rem] italic text-ink-soft">{work.venue}</span>
          {work.status && <span className="label-wide text-accent-strong">{work.status}</span>}
        </p>
        <Coauthors coauthors={work.coauthors} />
        <Supervisors supervisors={work.supervisors} />
        {work.award && (
          <p className="mt-2 inline-flex items-center gap-2 font-display text-sm font-semibold text-accent-strong">
            <Award aria-hidden="true" className="size-4 shrink-0" />
            <LinkedName value={work.award} />
          </p>
        )}
        {work.abstract && <Abstract text={work.abstract} />}
      </div>
      <DateLabel className="order-first sm:order-none">{formatTimeframe(work.timeframe)}</DateLabel>
    </article>
  );
}

export function ResearchSection({ research }: { research: ResearchGroup[] }) {
  return (
    <Section id="research">
      <div className="space-y-9">
        {research.map((group) => (
          <div key={group.label}>
            <GroupHeading>{group.label}</GroupHeading>
            <div className="mt-2 divide-y divide-rule border-y border-rule">
              {group.works.map((work) => (
                <ResearchEntry key={work.title} work={work} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
