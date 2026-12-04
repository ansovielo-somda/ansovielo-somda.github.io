import type { SectionId } from "./sections";

/** Where a section's top edge sits, in pixels from the top of the viewport. */
export type SectionPosition = { id: SectionId; top: number };

/**
 * The section being read: the last one, in page order, whose top has crossed the reading line.
 * The last section of a page is often too short to reach that line, so it wins once the page cannot scroll further.
 */
export function activeSection(positions: SectionPosition[], readingLine: number, isAtPageEnd: boolean): SectionId | null {
  const reached = isAtPageEnd ? positions : positions.filter(({ top }) => top <= readingLine);
  return reached.at(-1)?.id ?? null;
}
