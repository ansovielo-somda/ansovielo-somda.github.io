import type { StaticImageData } from "next/image";

export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type YearMonth = { year: number; month?: Month };

/** When something happened: one point in time, a closed span, an ongoing span, or a span with a planned end. */
export type Timeframe =
  | { at: YearMonth }
  | { from: YearMonth; to: YearMonth }
  | { from: YearMonth; to: "present" }
  | { from: YearMonth; expectedEnd: YearMonth };

export type Portrait = { image: StaticImageData; alt: string };

/** The hero splits the first name around the letter the oval portrait replaces. */
export type HeroName = {
  firstLine: { before: string; portraitLetter: string; after: string };
  secondLine: string;
};

export type PersonName = {
  display: string;
  given: string;
  additional: string;
  family: string;
  alternates: string[];
  hero: HeroName;
};

export type Organisation = { name: string; unit?: string; city: string };

export type ResearchWork = {
  title: string;
  venue: string;
  timeframe: Timeframe;
  note?: string;
  award?: string;
};

export type ResearchGroup = { label: string; works: ResearchWork[] };

export type Award = {
  title: string;
  issuer: string;
  timeframe: Timeframe;
  amount?: string;
};

export type Talk = { role: string; event: string; organiser: string; timeframe: Timeframe };

export type Position = {
  role: string;
  organisation: Organisation;
  timeframe: Timeframe;
  project?: string;
};

export type Degree = {
  degree: string;
  field: string;
  organisation: Organisation;
  timeframe: Timeframe;
  distinctions: string[];
};

export type Language = { name: string; level: string };

export type Contact = {
  email: string;
  linkedin: string;
  website: string;
  cvPath: string;
};

export type Profile = {
  name: PersonName;
  headline: string;
  tagline: string;
  highlight: string;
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
