import { ArrowUpRight } from "lucide-react";
import type { Award, Talk } from "@/lib/types";
import { formatTimeframe } from "@/lib/timeframe";
import { Section } from "@/components/ui/section";
import { DateLabel } from "@/components/ui/item-label";
import { LinkedName } from "@/components/ui/linked-name";

function AwardItem({ award }: { award: Award }) {
  return (
    <li className="border-t border-on-ink/20 py-5">
      <p className="figure flex flex-wrap items-baseline gap-x-3 text-[0.8125rem] font-medium text-on-ink-soft">
        <span>{formatTimeframe(award.timeframe)}</span>
        {award.amount && <span className="font-semibold text-accent-soft">{award.amount}</span>}
      </p>
      <h3 className="mt-2 text-balance font-display text-[1.4rem] font-bold leading-tight [font-stretch:85%] sm:text-[1.6rem]">{award.title}</h3>
      <p className="mt-1.5 font-serif text-[1.0625rem] text-on-ink-soft">
        {award.issuers.map((issuer, index) => (
          <span key={issuer.name}>
            {index > 0 && " & "}
            <LinkedName value={issuer} />
          </span>
        ))}
      </p>
      {award.announcement && (
        <a
          href={award.announcement}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex min-h-11 items-center gap-1.5 font-display text-sm font-semibold text-accent-soft transition-colors duration-200 hover:text-on-ink"
        >
          Read the announcement
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      )}
    </li>
  );
}

function TalkItem({ talk }: { talk: Talk }) {
  return (
    <li className="grid gap-1 border-t border-on-ink/20 py-4 sm:grid-cols-[minmax(0,1fr)_9rem] sm:gap-8">
      <p className="font-serif text-[1.0625rem] leading-relaxed">
        <span className="font-semibold">{talk.role}</span>, {talk.event} — <span className="text-on-ink-soft">{talk.organiser}</span>
      </p>
      <DateLabel className="order-first text-on-ink-soft sm:order-none">{formatTimeframe(talk.timeframe)}</DateLabel>
    </li>
  );
}

export function AwardsSection({ awards, talks }: { awards: Award[]; talks: Talk[] }) {
  return (
    <Section id="awards" tone="dark">
      <ul className="grid gap-x-12 md:grid-cols-2">
        {awards.map((award) => (
          <AwardItem key={award.title} award={award} />
        ))}
      </ul>

      <h3 className="label-wide mt-10 text-accent-soft">Talks &amp; conferences</h3>
      <ul className="mt-2 border-b border-on-ink/20">
        {talks.map((talk) => (
          <TalkItem key={`${talk.event}-${talk.organiser}`} talk={talk} />
        ))}
      </ul>
    </Section>
  );
}
