import type { Month, Timeframe, YearMonth } from "./types";

const MONTH_ABBREVIATIONS: Record<Month, string> = {
  1: "Jan.", 2: "Feb.", 3: "Mar.", 4: "Apr.", 5: "May", 6: "Jun.",
  7: "Jul.", 8: "Aug.", 9: "Sep.", 10: "Oct.", 11: "Nov.", 12: "Dec.",
};

const SPAN_SEPARATOR = " – ";

function formatYearMonth({ year, month }: YearMonth): string {
  return month ? `${MONTH_ABBREVIATIONS[month]} ${year}` : String(year);
}

function formatSpanStart(from: YearMonth, to: YearMonth): string {
  if (from.year === to.year && from.month) return MONTH_ABBREVIATIONS[from.month];
  return formatYearMonth(from);
}

export function formatTimeframe(timeframe: Timeframe): string {
  if ("at" in timeframe) return formatYearMonth(timeframe.at);
  if ("expectedEnd" in timeframe) {
    return `${formatYearMonth(timeframe.from)}${SPAN_SEPARATOR}${formatYearMonth(timeframe.expectedEnd)} (expected)`;
  }
  if (timeframe.to === "present") return `${formatYearMonth(timeframe.from)}${SPAN_SEPARATOR}present`;
  return `${formatSpanStart(timeframe.from, timeframe.to)}${SPAN_SEPARATOR}${formatYearMonth(timeframe.to)}`;
}
