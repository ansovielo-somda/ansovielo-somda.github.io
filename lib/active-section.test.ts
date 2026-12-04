import { activeSection } from "./active-section";

const READING_LINE = 400;

describe("activeSection", () => {
  const positions = (aboutTop: number, researchTop: number, contactTop: number) => [
    { id: "about" as const, top: aboutTop },
    { id: "research" as const, top: researchTop },
    { id: "contact" as const, top: contactTop },
  ];

  it("is none while the hero still covers the reading line", () => {
    expect(activeSection(positions(600, 1600, 2600), READING_LINE, false)).toBeNull();
  });

  it("is the section whose top has just crossed the reading line", () => {
    expect(activeSection(positions(400, 1400, 2400), READING_LINE, false)).toBe("about");
  });

  it("is the last section that has crossed the line, not an earlier one", () => {
    expect(activeSection(positions(-900, 120, 1120), READING_LINE, false)).toBe("research");
  });

  it("is the last section once the page cannot scroll further, even if it is too short to reach the line", () => {
    expect(activeSection(positions(-2000, -1000, 500), READING_LINE, true)).toBe("contact");
  });
});
