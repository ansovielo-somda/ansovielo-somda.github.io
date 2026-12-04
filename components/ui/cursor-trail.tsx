"use client";

import { useEffect, useRef, useState } from "react";
import { addPoint, fade, liveTrail, ribbonOutline, type TrailPoint } from "@/lib/cursor-trail";

const DESKTOP_POINTER = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const TRAIL_LIFETIME_MS = 380;
const MAX_POINTS = 32;
const HEAD_WIDTH_PX = 7;
// Navy is the one palette colour that shows on every surface; this light a touch keeps it a trace, not a stroke.
const OPACITY = 0.2;

/** Only for a mouse on a desktop, and never when the visitor asks for reduced motion. */
function useIsTrailWanted() {
  const [isWanted, setIsWanted] = useState(false);
  useEffect(() => {
    const desktopPointer = window.matchMedia(DESKTOP_POINTER);
    const reducedMotion = window.matchMedia(REDUCED_MOTION);
    const update = () => setIsWanted(desktopPointer.matches && !reducedMotion.matches);
    update();
    desktopPointer.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);
    return () => {
      desktopPointer.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);
  return isWanted;
}

function fitToViewport(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D) {
  const pixelRatio = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * pixelRatio;
  canvas.height = window.innerHeight * pixelRatio;
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

/**
 * One ribbon that narrows behind the cursor, plus a round head, filled in a single pass:
 * every pixel is painted once, so the colour stays even with no darker joints.
 */
function drawTrail(context: CanvasRenderingContext2D, trail: TrailPoint[], now: number) {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  const outline = ribbonOutline(trail, now, TRAIL_LIFETIME_MS, HEAD_WIDTH_PX);
  if (outline.length === 0) return;
  const head = trail[trail.length - 1];
  const headRadius = (HEAD_WIDTH_PX / 2) * fade(now - head.time, TRAIL_LIFETIME_MS);
  context.beginPath();
  outline.forEach(({ x, y }) => context.lineTo(x, y));
  context.closePath();
  context.moveTo(head.x + headRadius, head.y);
  context.arc(head.x, head.y, headRadius, 0, Math.PI * 2);
  context.fill();
}

function applyStyle(context: CanvasRenderingContext2D, colour: string | CanvasGradient | CanvasPattern) {
  context.fillStyle = colour;
  context.globalAlpha = OPACITY;
}

function prepareContext(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return null;
  fitToViewport(canvas, context);
  applyStyle(context, getComputedStyle(document.documentElement).getPropertyValue("--color-ink").trim());
  return context;
}

/** Animates while the trail has live points, then stops so an idle page costs nothing. */
function startTrail(canvas: HTMLCanvasElement) {
  const context = prepareContext(canvas);
  if (!context) return () => {};
  let trail: TrailPoint[] = [];
  let frame = 0;

  const render = () => {
    const now = performance.now();
    trail = liveTrail(trail, now, TRAIL_LIFETIME_MS);
    drawTrail(context, trail, now);
    frame = trail.length > 0 ? requestAnimationFrame(render) : 0;
  };
  const handlePointerMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    trail = addPoint(trail, { x: event.clientX, y: event.clientY, time: performance.now() }, MAX_POINTS);
    if (!frame) frame = requestAnimationFrame(render);
  };
  const handleResize = () => {
    const colour = context.fillStyle;
    fitToViewport(canvas, context);
    applyStyle(context, colour);
  };

  window.addEventListener("pointermove", handlePointerMove, { passive: true });
  window.addEventListener("resize", handleResize);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", handlePointerMove);
    window.removeEventListener("resize", handleResize);
  };
}

/** A soft navy trail behind the mouse; purely decorative, it never blocks a click. */
export function CursorTrail() {
  const isWanted = useIsTrailWanted();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isWanted || !canvasRef.current) return;
    return startTrail(canvasRef.current);
  }, [isWanted]);

  if (!isWanted) return null;
  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] h-full w-full" />;
}
