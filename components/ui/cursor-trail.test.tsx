import { act, render } from "@testing-library/react";
import { CursorTrail } from "./cursor-trail";

function mockMediaQueries(matching: string[]) {
  window.matchMedia = (query: string) =>
    ({ matches: matching.includes(query), media: query, addEventListener: () => {}, removeEventListener: () => {} }) as unknown as MediaQueryList;
}

const DESKTOP_POINTER = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

describe("CursorTrail", () => {
  beforeEach(() => {
    HTMLCanvasElement.prototype.getContext = (() => null) as typeof HTMLCanvasElement.prototype.getContext;
  });

  it("draws on a decorative layer that never catches clicks, on a desktop pointer", () => {
    mockMediaQueries([DESKTOP_POINTER]);
    const { container } = render(<CursorTrail />);
    const canvas = container.querySelector("canvas");
    expect(canvas).toHaveAttribute("aria-hidden", "true");
    expect(canvas).toHaveClass("pointer-events-none");
  });

  it("stays off on touch screens", () => {
    mockMediaQueries([]);
    const { container } = render(<CursorTrail />);
    expect(container.querySelector("canvas")).toBeNull();
  });

  it("stays off when the visitor asks for reduced motion", () => {
    mockMediaQueries([DESKTOP_POINTER, REDUCED_MOTION]);
    const { container } = render(<CursorTrail />);
    expect(container.querySelector("canvas")).toBeNull();
  });
});

describe("CursorTrail drawing", () => {
  let fills = 0;
  let clears = 0;

  beforeEach(() => {
    fills = 0;
    clears = 0;
    const context = {
      setTransform() {},
      beginPath() {},
      moveTo() {},
      lineTo() {},
      closePath() {},
      arc() {},
      clearRect: () => (clears += 1),
      fill: () => (fills += 1),
    };
    HTMLCanvasElement.prototype.getContext = (() => context) as unknown as typeof HTMLCanvasElement.prototype.getContext;
    vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance", "setTimeout"] });
    mockMediaQueries([DESKTOP_POINTER]);
    render(<CursorTrail />);
  });

  afterEach(() => vi.useRealTimers());

  function moveMouse(x: number, pointerType = "mouse") {
    act(() => {
      window.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: 100, pointerType }));
    });
  }

  function advance(ms: number) {
    act(() => {
      vi.advanceTimersByTime(ms);
    });
  }

  it("draws the trail between consecutive mouse positions", () => {
    moveMouse(10);
    moveMouse(40);
    advance(20);
    expect(fills).toBeGreaterThan(0);
  });

  it("ignores touch and pen pointers", () => {
    moveMouse(10, "touch");
    moveMouse(40, "pen");
    advance(20);
    expect(fills).toBe(0);
  });

  it("clears the trail and stops animating once it has faded", () => {
    moveMouse(10);
    moveMouse(40);
    advance(1000);
    const fillsAfterFade = fills;
    const clearsAfterFade = clears;
    advance(1000);
    expect(clearsAfterFade).toBeGreaterThan(0);
    expect(fills).toBe(fillsAfterFade);
    expect(clears).toBe(clearsAfterFade);
  });
});
