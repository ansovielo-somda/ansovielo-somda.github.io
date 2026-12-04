export type SplitName = { givenNames: string; familyName: string };

/** Splits a displayed name before its last word, the family name: "Ansovielo Christopher SOMDA". */
export function splitFamilyName(name: string): SplitName {
  const lastSpace = name.lastIndexOf(" ");
  return { givenNames: name.slice(0, Math.max(lastSpace, 0)), familyName: name.slice(lastSpace + 1) };
}
