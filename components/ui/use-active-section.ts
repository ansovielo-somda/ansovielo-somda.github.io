"use client";

import { useEffect, useState } from "react";
import { activeSection, type SectionPosition } from "@/lib/active-section";
import { SECTIONS, type SectionId } from "@/lib/sections";

/** A section counts as being read once its top edge passes 40% of the viewport height. */
const READING_LINE_RATIO = 0.4;
/** Fractional scroll offsets can leave the page a pixel short of its real end. */
const PAGE_END_TOLERANCE_PX = 1;

function readSectionPositions(): SectionPosition[] {
  return SECTIONS.flatMap(({ id }) => {
    const section = document.getElementById(id);
    return section ? [{ id, top: section.getBoundingClientRect().top }] : [];
  });
}

function isAtPageEnd(): boolean {
  return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - PAGE_END_TOLERANCE_PX;
}

/** The section the visitor is reading, kept in step with scrolling and resizing, one reading per frame. */
export function useActiveSection(): SectionId | null {
  const [activeId, setActiveId] = useState<SectionId | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setActiveId(activeSection(readSectionPositions(), window.innerHeight * READING_LINE_RATIO, isAtPageEnd()));
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return activeId;
}
