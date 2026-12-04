"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { splitFamilyName } from "@/lib/person-name";
import { SECTIONS, type SectionId } from "@/lib/sections";
import { cn } from "@/lib/utils";
import { useActiveSection } from "./use-active-section";

type SiteHeaderProps = { brand: string; homeLabel: string; cvHref: string };

type SectionLinksProps = { activeId: SectionId | null; onNavigate?: () => void; className: string; linkClassName: string };

function SectionLinks({ activeId, onNavigate, className, linkClassName }: SectionLinksProps) {
  return (
    <ul className={className}>
      {SECTIONS.map(({ id, label }) => (
        <li key={id}>
          <a href={`#${id}`} onClick={onNavigate} aria-current={id === activeId ? "true" : undefined} className={linkClassName}>
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

type DismissOptions = {
  isOpen: boolean;
  container: RefObject<HTMLElement | null>;
  onEscape: () => void;
  onOutsidePress: () => void;
};

/** Closes an open panel with Escape or a press anywhere outside its container. */
function useDismiss({ isOpen, container, onEscape, onOutsidePress }: DismissOptions) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onEscape();
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (!container.current?.contains(event.target as Node)) onOutsidePress();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen, container, onEscape, onOutsidePress]);
}

/** The full name: given names above the family name on phones, one line from small tablets up. */
function BrandName({ name, homeLabel }: { name: string; homeLabel: string }) {
  const { givenNames, familyName } = splitFamilyName(name);
  return (
    <a href="#top" aria-label={homeLabel} className="min-w-0 font-serif font-semibold leading-tight">
      <span className="block text-sm sm:inline sm:text-xl">{givenNames}</span>{" "}
      <span className="block text-base sm:inline sm:text-xl">{familyName}</span>
    </a>
  );
}

const LINK_CLASS = "transition-colors duration-200 hover:text-accent-soft aria-[current=true]:text-accent-soft";
// The current section is marked by a bar as well as a colour, so it never relies on colour alone.
const DESKTOP_LINK_CLASS = cn(
  LINK_CLASS,
  "relative py-1 after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-200 aria-[current=true]:after:scale-x-100 motion-reduce:after:transition-none",
);
const MOBILE_LINK_CLASS = cn(LINK_CLASS, "-ml-3.5 flex min-h-12 items-center border-l-2 border-transparent pl-3 aria-[current=true]:border-accent");
const PANEL_TRANSITION = "duration-300 ease-out motion-reduce:transition-none";

export function SiteHeader({ brand, homeLabel, cvHref }: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const activeId = useActiveSection();

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const closeMenuAndRefocus = useCallback(() => {
    setIsMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);
  useDismiss({ isOpen: isMenuOpen, container: headerRef, onEscape: closeMenuAndRefocus, onOutsidePress: closeMenu });

  return (
    <>
      <header ref={headerRef} className="surface-ink sticky top-0 z-50 border-b border-on-ink/10">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:gap-6 sm:px-8">
          <BrandName name={brand} homeLabel={homeLabel} />

          <nav aria-label="Main" className="hidden lg:block">
            <SectionLinks activeId={activeId} className="flex gap-7 font-sans text-[0.95rem] font-medium" linkClassName={DESKTOP_LINK_CLASS} />
          </nav>

          <div className="flex items-center gap-1">
            <a
              href={cvHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-accent px-4 font-sans text-sm font-semibold text-on-ink transition-colors duration-200 hover:bg-accent-soft hover:text-ink"
            >
              CV
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex min-h-11 items-center gap-2 px-2 font-sans text-sm font-semibold sm:px-3 lg:hidden"
            >
              {isMenuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
              Menu
            </button>
          </div>
        </div>

        {/* Animating grid rows from 0fr to 1fr folds the panel to its natural height without measuring it. */}
        <div
          inert={!isMenuOpen}
          aria-hidden={!isMenuOpen}
          className={cn(
            "grid transition-[grid-template-rows,visibility] lg:hidden",
            PANEL_TRANSITION,
            isMenuOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
          )}
        >
          <nav id="mobile-menu" aria-label="Mobile" className="overflow-hidden">
            <SectionLinks
              activeId={activeId}
              onNavigate={closeMenu}
              className="mx-auto max-w-6xl border-t border-on-ink/10 px-5 py-3 font-sans text-lg font-semibold sm:px-8"
              linkClassName={MOBILE_LINK_CLASS}
            />
          </nav>
        </div>
      </header>

      {/* Veil under the open menu: it dims the page and catches the tap that closes the menu. */}
      <div
        aria-hidden="true"
        className={cn(
          "fixed inset-x-0 bottom-0 top-16 z-40 bg-ink/40 transition-opacity lg:hidden",
          PANEL_TRANSITION,
          isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
    </>
  );
}
