import type { CSSProperties } from "react";

const STAGGER_MS = 45;

/** Delay for the n-th element of a sequence so it reveals left to right. */
export function staggerDelay(index: number): CSSProperties {
  return { animationDelay: `${index * STAGGER_MS}ms` };
}

type BlurLettersProps = { text: string; startIndex?: number };

/**
 * Letters that blur in one after another. Pure CSS: the text is visible without JavaScript,
 * and stays still when the visitor asks for reduced motion.
 */
export function BlurLetters({ text, startIndex = 0 }: BlurLettersProps) {
  return [...text].map((character, index) =>
    character === " " ? (
      " "
    ) : (
      <span key={index} className="inline-block motion-safe:animate-blur-in" style={staggerDelay(startIndex + index)}>
        {character}
      </span>
    ),
  );
}
