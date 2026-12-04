import Image from "next/image";
import { ArrowDown, Award } from "lucide-react";
import type { Portrait, Profile } from "@/lib/types";
import { BlurLetters, staggerDelay } from "./blur-text";

type PortraitLetterProps = { letter: string; portrait: Portrait; sequenceIndex: number };

/** The portrait takes the place of a letter of the name; the real letter stays in the text for search engines. */
function PortraitLetter({ letter, portrait, sequenceIndex }: PortraitLetterProps) {
  return (
    <span className="relative inline-block">
      <span className="text-transparent">{letter}</span>
      <span
        className="absolute left-1/2 top-[48%] h-[0.92em] w-[0.6em] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[50%] border-[0.07em] border-accent bg-ink motion-safe:animate-blur-in"
        style={staggerDelay(sequenceIndex)}
      >
        <Image
          src={portrait.image}
          alt={portrait.alt}
          fill
          priority
          sizes="(min-width: 1024px) 160px, 24vw"
          className="object-cover object-top"
        />
      </span>
    </span>
  );
}

export function PortfolioHero({ profile }: { profile: Profile }) {
  const { before, portraitLetter, after } = profile.name.hero.firstLine;
  const secondLineStart = before.length + portraitLetter.length + after.length;
  const introDelay = staggerDelay(secondLineStart + profile.name.hero.secondLine.length);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="surface-ink relative isolate flex flex-col items-center justify-center overflow-hidden px-4 pb-24 pt-14 sm:min-h-[min(calc(100svh-4rem),54rem)] sm:pt-12"
    >
      <h1
        id="hero-title"
        aria-label={profile.name.display}
        className="text-center font-display text-[clamp(3.6rem,17.5vw,13.5rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.01em] text-accent [font-stretch:62%]"
      >
        <span aria-hidden="true" className="block whitespace-nowrap">
          <BlurLetters text={before} />
          <PortraitLetter letter={portraitLetter} portrait={profile.portrait} sequenceIndex={before.length} />
          <BlurLetters text={after} startIndex={before.length + portraitLetter.length} />
        </span>{" "}
        <span aria-hidden="true" className="block whitespace-nowrap">
          <BlurLetters text={profile.name.hero.secondLine} startIndex={secondLineStart} />
        </span>
      </h1>

      <div className="mt-9 max-w-2xl text-center motion-safe:animate-blur-in" style={introDelay}>
        <p className="text-balance font-serif text-lg leading-relaxed text-on-ink sm:text-xl">{profile.tagline}</p>
        <p className="mt-5 inline-flex items-start gap-2 text-left font-display text-sm font-semibold text-accent-soft sm:text-base">
          <Award aria-hidden="true" className="mt-0.5 size-4 shrink-0 sm:size-5" />
          <span>{profile.highlight}</span>
        </p>
      </div>

      <a
        href="#about"
        className="absolute bottom-5 left-1/2 inline-flex min-h-11 -translate-x-1/2 items-center gap-2 px-3 font-display text-sm font-semibold text-on-ink-soft transition-colors duration-200 hover:text-on-ink"
      >
        Discover the portfolio
        <ArrowDown aria-hidden="true" className="size-4" />
      </a>
    </section>
  );
}
