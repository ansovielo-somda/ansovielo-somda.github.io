import { addPoint, fade, liveTrail, ribbonOutline, type TrailPoint } from "./cursor-trail";

const point = (time: number, x = 0): TrailPoint => ({ x, y: 0, time });

describe("addPoint", () => {
  it("appends the newest position at the end", () => {
    expect(addPoint([point(1)], point(2, 5), 10)).toEqual([point(1), point(2, 5)]);
  });

  it("drops the oldest positions beyond the maximum", () => {
    const trail = [point(1), point(2), point(3)];
    expect(addPoint(trail, point(4), 3)).toEqual([point(2), point(3), point(4)]);
  });

  it("does not modify the trail it receives", () => {
    const trail = [point(1)];
    addPoint(trail, point(2), 10);
    expect(trail).toEqual([point(1)]);
  });
});

describe("liveTrail", () => {
  it("keeps only positions younger than the lifetime", () => {
    const trail = [point(0), point(500), point(900)];
    expect(liveTrail(trail, 1000, 400)).toEqual([point(900)]);
  });

  it("drops a position exactly as old as the lifetime", () => {
    expect(liveTrail([point(600)], 1000, 400)).toEqual([]);
  });
});

describe("fade", () => {
  it("is fully visible when new and invisible at the end of its life", () => {
    expect(fade(0, 400)).toBe(1);
    expect(fade(200, 400)).toBe(0.5);
    expect(fade(400, 400)).toBe(0);
  });

  it("stays between 0 and 1", () => {
    expect(fade(-50, 400)).toBe(1);
    expect(fade(900, 400)).toBe(0);
  });
});

describe("ribbonOutline", () => {
  it("has no outline with fewer than two positions", () => {
    expect(ribbonOutline([point(0)], 0, 400, 8)).toEqual([]);
  });

  it("goes out along one side and back along the other, widest at the newest position", () => {
    const trail = [point(0, 0), point(100, 10), point(200, 20)];
    expect(ribbonOutline(trail, 200, 400, 8)).toEqual([
      { x: 0, y: 2 },
      { x: 10, y: 3 },
      { x: 20, y: 4 },
      { x: 20, y: -4 },
      { x: 10, y: -3 },
      { x: 0, y: -2 },
    ]);
  });
});
