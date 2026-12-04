/** Page sections in reading order: the navigation, anchors and section numbers all come from here. */
export const SECTIONS = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "awards", label: "Awards & impact" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

export function describeSection(id: SectionId) {
  const index = SECTIONS.findIndex((section) => section.id === id);
  return { label: SECTIONS[index].label, number: String(index + 1).padStart(2, "0") };
}
