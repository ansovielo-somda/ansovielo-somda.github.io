export type TrailPoint = { x: number; y: number; time: number };

/** Adds the newest pointer position and keeps at most `maxPoints`, newest last. */
export function addPoint(trail: TrailPoint[], point: TrailPoint, maxPoints: number): TrailPoint[] {
  return [...trail, point].slice(-maxPoints);
}

/** Positions still young enough to be drawn. */
export function liveTrail(trail: TrailPoint[], now: number, lifetimeMs: number): TrailPoint[] {
  return trail.filter((point) => now - point.time < lifetimeMs);
}

/** 1 for a brand-new position, 0 at the end of its life. */
export function fade(ageMs: number, lifetimeMs: number): number {
  return Math.min(1, Math.max(0, 1 - ageMs / lifetimeMs));
}

export type Vector = { x: number; y: number };

/** Unit vector perpendicular to the path at `index`, from its neighbours. */
function normalAt(trail: TrailPoint[], index: number): Vector {
  const before = trail[Math.max(0, index - 1)];
  const after = trail[Math.min(trail.length - 1, index + 1)];
  const dx = after.x - before.x;
  const dy = after.y - before.y;
  const length = Math.hypot(dx, dy) || 1;
  return { x: -dy / length, y: dx / length };
}

/**
 * Closed outline of a ribbon that follows the trail and narrows with age.
 * Filled once, it paints every pixel a single time: no darker joints between segments.
 */
export function ribbonOutline(trail: TrailPoint[], now: number, lifetimeMs: number, headWidth: number): Vector[] {
  if (trail.length < 2) return [];
  const left: Vector[] = [];
  const right: Vector[] = [];
  trail.forEach((point, index) => {
    const normal = normalAt(trail, index);
    const halfWidth = (headWidth / 2) * fade(now - point.time, lifetimeMs);
    left.push({ x: point.x + normal.x * halfWidth, y: point.y + normal.y * halfWidth });
    right.push({ x: point.x - normal.x * halfWidth, y: point.y - normal.y * halfWidth });
  });
  return [...left, ...right.reverse()];
}
