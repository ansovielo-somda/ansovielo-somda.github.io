const SUFFIXES: Record<number, string> = { 1: "st", 2: "nd", 3: "rd" };
const TEENS = new Set([11, 12, 13]);

/** 1 → "1st", 2 → "2nd", 11 → "11th", 22 → "22nd". */
export function ordinal(position: number): string {
  const lastTwoDigits = position % 100;
  const suffix = TEENS.has(lastTwoDigits) ? "th" : (SUFFIXES[position % 10] ?? "th");
  return `${position}${suffix}`;
}
