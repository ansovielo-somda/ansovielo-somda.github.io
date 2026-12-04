import type { Profile } from "@/lib/types";

const image = { src: "/portrait.webp", width: 400, height: 600 };

export const profileFixture: Profile = {
  name: {
    display: "Jane Q. Doe",
    short: "J. Q. Doe",
    given: "Jane",
    additional: "Quinn",
    family: "Doe",
    alternates: ["Jane Quinn Doe", "J. Q. Doe"],
    hero: { firstLine: { before: "Ja", portraitLetter: "n", after: "e" }, secondLine: "Q. Doe" },
  },
  seo: { title: "Jane Q. Doe — Energy Economist", description: "Jane Q. Doe, PhD candidate in energy economics." },
  headline: "PhD candidate in energy economics",
  tagline: "Studying household energy demand.",
  highlight: "Best Thesis Award 2025",
  bio: ["I study energy.", "I trained in economics."],
  portrait: { image, alt: "Portrait of Jane Q. Doe" },
  graduationPhoto: { image, alt: "Jane Q. Doe at graduation", caption: "Graduation day." },
  affiliation: {
    name: "University of Testing",
    url: "https://testing.example.edu/",
    unit: { name: "Lab of Examples", url: "https://lab.example.edu/" },
    city: "Testville",
  },
  employer: { name: "Testing School of Management", city: "Testville" },
  researchInterests: ["Energy economics", "Microeconometrics"],
  methods: ["Discrete choice models"],
  software: ["R", "Stata"],
  languages: [
    { name: "English", level: "Full professional" },
    { name: "French", level: "Native" },
  ],
  contact: {
    email: "jane@example.org",
    linkedin: "https://www.linkedin.com/in/jane-doe/",
    website: "https://sites.google.com/view/jane-doe",
    cvPath: "/jane-doe-cv.pdf",
  },
  research: [
    {
      label: "Master's thesis",
      works: [
        {
          title: "Household Energy Choices",
          venue: "University of Elsewhere",
          timeframe: { at: { year: 2025 } },
          award: { name: "Best Thesis Award", url: "https://society.example.org/award" },
          supervisors: [{ name: "Ada Lovelace", url: "https://ada.example.org/" }, { name: "Alan Turing" }],
          abstract: "This thesis studies how households choose energy.",
        },
      ],
    },
    {
      label: "Selected research projects",
      works: [
        {
          title: "Bank Access",
          venue: "Econometrics project",
          timeframe: { at: { year: 2024 } },
          status: "Draft",
          coauthors: [{ name: "Sam Coauthor", url: "https://www.linkedin.com/in/sam-coauthor" }],
        },
      ],
    },
  ],
  awards: [
    {
      title: "Best Thesis Award",
      issuers: [{ name: "Society of Examples", url: "https://society.example.org/" }, { name: "Example Fund" }],
      timeframe: { at: { year: 2025, month: 12 } },
      amount: "€500",
      announcement: "https://society.example.org/award",
    },
  ],
  talks: [
    { role: "Presenter", event: "PhD Workshop", organiser: "Example Association", timeframe: { at: { year: 2026, month: 4 } } },
  ],
  experience: [
    {
      role: "Research Engineer",
      organisation: { name: "Testing School of Management", city: "Testville" },
      timeframe: { from: { year: 2025, month: 10 }, to: "present" },
      project: { name: "FlexExample project", url: "https://project.example.org/" },
    },
  ],
  education: [
    {
      degree: "M.Sc.",
      field: "Development Economics",
      organisation: { name: "University of Elsewhere", city: "Otherville" },
      timeframe: { from: { year: 2023 }, to: { year: 2025 } },
      honours: "High Honours",
      supervisors: [{ name: "Ada Lovelace", url: "https://ada.example.org/" }, { name: "Alan Turing" }],
      rank: { position: 2, cohort: 13 },
      gpa: { score: 16.02, scale: 20 },
    },
  ],
};
