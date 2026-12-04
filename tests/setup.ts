import "@testing-library/jest-dom/vitest";

// jsdom has no matchMedia; real browsers do. Default: no media query matches (a touch screen).
window.matchMedia = (query: string) =>
  ({ matches: false, media: query, addEventListener: () => {}, removeEventListener: () => {} }) as unknown as MediaQueryList;
