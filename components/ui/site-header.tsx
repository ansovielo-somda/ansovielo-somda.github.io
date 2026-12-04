"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { Download, Menu, X } from "lucide-react";
import { SECTIONS } from "@/lib/sections";
import { cn } from "@/lib/utils";

type SiteHeaderProps = { brand: string; homeLabel: string; cvHref: string };

type SectionLinksProps = { onNavigate?: () => void; className: string; linkClassName: string };

function SectionLinks({ onNavigate, className, linkClassName }: SectionLinksProps) {
  return (
    <ul className={className}>
      {SECTIONS.map(({ id, label }) => (
        <li key={id}>
          <a href={`#${id}`} onClick={onNavigate} className={linkClassName}>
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

const LINK_CLASS = "transition-colors duration-200 hover:text-accent-soft";
const PANEL_TRANSITION = "duration-300 ease-out motion-reduce:transition-none";

export function SiteHeader({ brand, homeLabel, cvHref }: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const closeMenuAndRefocus = useCallback(() => {
    setIsMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);
  useDismiss({ isOpen: isMenuOpen, container: headerRef, onEscape: closeMenuAndRefocus, onOutsidePress: closeMenu });

  return (
    <>
      <header ref={headerRef} className="surface-ink sticky top-0 z-50 border-b border-on-ink/10">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          <a href="#top" aria-label={homeLabel} className="font-display text-lg font-extrabold uppercase tracking-wide [font-stretch:80%]">
            {brand}
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <SectionLinks className="flex gap-7 font-display text-[0.95rem] font-medium" linkClassName={LINK_CLASS} />
          </nav>

          <div className="flex items-center gap-1">
            <a
              href={cvHref}
              download
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-accent px-4 font-display text-sm font-semibold text-on-ink transition-colors duration-200 hover:bg-accent hover:text-ink"
            >
              <Download aria-hidden="true" className="size-4" />
              CV
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex min-h-11 items-center gap-2 px-3 font-display text-sm font-semibold lg:hidden"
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
              onNavigate={closeMenu}
              className="mx-auto max-w-6xl border-t border-on-ink/10 px-5 py-3 font-display text-lg font-semibold sm:px-8"
              linkClassName={cn(LINK_CLASS, "flex min-h-12 items-center")}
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
