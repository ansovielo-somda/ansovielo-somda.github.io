import Image from "next/image";
import type { Degree, Portrait } from "@/lib/types";
import { ordinal } from "@/lib/ordinal";
import { formatTimeframe } from "@/lib/timeframe";
import { OrganisationLine } from "@/components/ui/linked-name";
import { Section } from "@/components/ui/section";
import { DateLabel } from "@/components/ui/item-label";

function Figure({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-2">
      <dt className="label-wide text-ink-soft">{label}</dt>
      <dd className="figure text-base font-semibold text-ink">{value}</dd>
    </div>
  );
}

function DegreeFigures({ degree: { rank, gpa } }: { degree: Degree }) {
  if (!rank && !gpa) return null;
  return (
    <dl className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
      {rank && <Figure label="Rank" value={`${ordinal(rank.position)} of ${rank.cohort}`} />}
      {gpa && <Figure label="GPA" value={`${gpa.score.toFixed(2)}/${gpa.scale}`} />}
    </dl>
  );
}

function DegreeItem({ degree }: { degree: Degree }) {
  return (
    <li className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[minmax(0,1fr)_11rem] sm:gap-8">
      <div>
        <h3 className="font-display text-xl font-bold leading-snug sm:text-[1.4rem]">
          {degree.degree} {degree.field}
        </h3>
        <p className="mt-1 font-serif text-[1.0625rem] text-ink-soft">
          <OrganisationLine organisation={degree.organisation} />
        </p>
        {(degree.honours ?? degree.funding) && (
          <p className="mt-2 font-display text-[0.95rem] font-semibold text-accent-strong">{degree.honours ?? degree.funding}</p>
        )}
        <DegreeFigures degree={degree} />
      </div>
      <DateLabel className="order-first sm:order-none">{formatTimeframe(degree.timeframe)}</DateLabel>
    </li>
  );
}

function GraduationFigure({ photo }: { photo: Portrait }) {
  return (
    <figure className="flex items-end gap-4 lg:block">
      <Image src={photo.image} alt={photo.alt} sizes="(min-width: 1024px) 13rem, 6rem" className="h-auto w-24 shrink-0 rounded-sm lg:w-full" />
      {photo.caption && <figcaption className="font-display text-sm leading-snug text-ink-soft lg:mt-3">{photo.caption}</figcaption>}
    </figure>
  );
}

type EducationSectionProps = { education: Degree[]; graduationPhoto: Portrait };

export function EducationSection({ education, graduationPhoto }: EducationSectionProps) {
  return (
    <Section id="education" aside={<GraduationFigure photo={graduationPhoto} />}>
      <ol className="border-t border-rule">
        {education.map((degree) => (
          <DegreeItem key={`${degree.degree}-${degree.field}`} degree={degree} />
        ))}
      </ol>
    </Section>
  );
}
