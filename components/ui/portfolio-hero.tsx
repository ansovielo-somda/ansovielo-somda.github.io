import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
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

function NameLine({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden="true" className="block whitespace-nowrap">
      {children}
    </span>
  );
}

export function PortfolioHero({ profile }: { profile: Profile }) {
  const { lineAbove, portraitLine, lineBelow } = profile.name.hero;
  const portraitIndex = lineAbove.length + portraitLine.before.length;
  const afterPortraitIndex = portraitIndex + portraitLine.portraitLetter.length;
  const lineBelowStart = afterPortraitIndex + portraitLine.after.length;
  const introDelay = staggerDelay(lineBelowStart + lineBelow.length);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="surface-ink relative isolate flex flex-col items-center justify-center overflow-hidden px-4 pb-24 pt-14 sm:min-h-[min(calc(100svh-4rem),54rem)] sm:pt-12"
    >
      <h1
        id="hero-title"
        aria-label={profile.name.display}
        className="text-center font-display text-[length:clamp(3.6rem,min(17.5vw,22svh),13.5rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.01em] text-accent-soft [font-stretch:62%]"
      >
        <NameLine>
          <BlurLetters text={lineAbove} />
        </NameLine>{" "}
        <NameLine>
          <BlurLetters text={portraitLine.before} startIndex={lineAbove.length} />
          <PortraitLetter letter={portraitLine.portraitLetter} portrait={profile.portrait} sequenceIndex={portraitIndex} />
          <BlurLetters text={portraitLine.after} startIndex={afterPortraitIndex} />
        </NameLine>{" "}
        <NameLine>
          <BlurLetters text={lineBelow} startIndex={lineBelowStart} />
        </NameLine>
      </h1>

      <p
        className="mt-9 max-w-2xl text-balance text-center font-serif text-lg leading-relaxed text-on-ink motion-safe:animate-blur-in sm:text-xl"
        style={introDelay}
      >
        {profile.tagline}
      </p>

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
