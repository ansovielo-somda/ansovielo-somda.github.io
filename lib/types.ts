import type { StaticImageData } from "next/image";

export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type YearMonth = { year: number; month?: Month };

/** When something happened: one point in time, a closed span, an ongoing span, or a span with a planned end. */
export type Timeframe =
  | { at: YearMonth }
  | { from: YearMonth; to: YearMonth }
  | { from: YearMonth; to: "present" }
  | { from: YearMonth; expectedEnd: YearMonth };

export type Portrait = { image: StaticImageData; alt: string; caption?: string };

/** The hero sets the name on three lines; the oval portrait replaces one letter of the middle line. */
export type HeroName = {
  lineAbove: string;
  portraitLine: { before: string; portraitLetter: string; after: string };
  lineBelow: string;
};

export type PersonName = {
  display: string;
  short: string;
  given: string;
  additional: string;
  family: string;
  alternates: string[];
  hero: HeroName;
};

/** A name, with the page that presents it when there is one. */
export type LinkedName = { name: string; url?: string };

export type Organisation = LinkedName & { unit?: LinkedName; city: string };

export type ResearchWork = {
  title: string;
  venue: string;
  timeframe: Timeframe;
  status?: string;
  coauthors?: LinkedName[];
  supervisors?: LinkedName[];
  abstract?: string;
  award?: LinkedName;
};

export type ResearchGroup = { label: string; works: ResearchWork[] };

export type Award = {
  title: string;
  issuers: LinkedName[];
  timeframe: Timeframe;
  amount?: string;
  /** Public page announcing the award, as evidence. */
  announcement?: string;
};

export type Talk = { role: string; event: string; organiser: string; timeframe: Timeframe };

export type Position = {
  role: string;
  organisation: Organisation;
  timeframe: Timeframe;
  project?: LinkedName;
};

export type ClassRank = { position: number; cohort: number };

/** Grade point average on the French scale, e.g. 16.02 out of 20. */
export type GradeAverage = { score: number; scale: number };

export type Degree = {
  degree: string;
  field: string;
  organisation: Organisation;
  timeframe: Timeframe;
  honours?: string;
  rank?: ClassRank;
  gpa?: GradeAverage;
  funding?: string;
  supervisors?: LinkedName[];
};

export type Language = { name: string; level: string };

export type Contact = {
  email: string;
  linkedin: string;
  website: string;
  cvPath: string;
};

export type Seo = { title: string; description: string };

export type Profile = {
  name: PersonName;
  seo: Seo;
  headline: string;
  tagline: string;
  bio: string[];
  portrait: Portrait;
  graduationPhoto: Portrait;
  affiliation: Organisation;
  employer: Organisation;
  researchInterests: string[];
  methods: string[];
  software: string[];
  languages: Language[];
  contact: Contact;
  research: ResearchGroup[];
  awards: Award[];
  talks: Talk[];
  experience: Position[];
  education: Degree[];
};
