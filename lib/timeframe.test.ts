import { formatTimeframe } from "./timeframe";

describe("formatTimeframe", () => {
  it("shows a single month as an abbreviated month and year", () => {
    expect(formatTimeframe({ at: { year: 2023, month: 7 } })).toBe("Jul. 2023");
  });

  it("shows a single year on its own", () => {
    expect(formatTimeframe({ at: { year: 2025 } })).toBe("2025");
  });

  it("does not abbreviate May", () => {
    expect(formatTimeframe({ at: { year: 2026, month: 5 } })).toBe("May 2026");
  });

  it("marks an ongoing span as present", () => {
    expect(formatTimeframe({ from: { year: 2025, month: 10 }, to: "present" })).toBe("Oct. 2025 – present");
  });

  it("writes the year once when a span starts and ends in the same year", () => {
    expect(formatTimeframe({ from: { year: 2025, month: 2 }, to: { year: 2025, month: 7 } })).toBe("Feb. – Jul. 2025");
  });

  it("writes both years when a span crosses years", () => {
    expect(formatTimeframe({ from: { year: 2022, month: 9 }, to: { year: 2024, month: 12 } })).toBe("Sep. 2022 – Dec. 2024");
  });

  it("joins year-only spans", () => {
    expect(formatTimeframe({ from: { year: 2023 }, to: { year: 2025 } })).toBe("2023 – 2025");
  });

  it("flags a planned end as expected", () => {
    expect(formatTimeframe({ from: { year: 2025 }, expectedEnd: { year: 2028 } })).toBe("2025 – 2028 (expected)");
  });
});
