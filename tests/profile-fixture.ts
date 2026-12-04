import type { Profile } from "@/lib/types";

const image = { src: "/portrait.webp", width: 400, height: 600 };

export const profileFixture: Profile = {
  name: {
    display: "Jane Q. Doe",
    given: "Jane",
    additional: "Quinn",
    family: "Doe",
    alternates: ["Jane Quinn Doe", "J. Q. Doe"],
    hero: { firstLine: { before: "Ja", portraitLetter: "n", after: "e" }, secondLine: "Q. Doe" },
  },
  headline: "PhD candidate in energy economics",
  tagline: "Studying household energy demand.",
  highlight: "Best Thesis Award 2025",
  bio: ["I study energy.", "I trained in economics."],
  portrait: { image, alt: "Portrait of Jane Q. Doe" },
  graduationPhoto: { image, alt: "Jane Q. Doe at graduation" },
  affiliation: { name: "University of Testing", unit: "Lab of Examples", city: "Testville" },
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
          award: "Best Thesis Award",
        },
      ],
    },
    {
      label: "Selected research projects",
      works: [
        { title: "Bank Access", venue: "Econometrics project", timeframe: { at: { year: 2024 } }, note: "Co-authored" },
      ],
    },
  ],
  awards: [
    { title: "Best Thesis Award", issuer: "Society of Examples", timeframe: { at: { year: 2025, month: 12 } }, amount: "€500" },
  ],
  talks: [
    { role: "Presenter", event: "PhD Workshop", organiser: "Example Association", timeframe: { at: { year: 2026, month: 4 } } },
  ],
  experience: [
    {
      role: "Research Engineer",
      organisation: { name: "Testing School of Management", city: "Testville" },
      timeframe: { from: { year: 2025, month: 10 }, to: "present" },
    },
  ],
  education: [
    {
      degree: "M.Sc.",
      field: "Development Economics",
      organisation: { name: "University of Elsewhere", city: "Otherville" },
      timeframe: { from: { year: 2023 }, to: { year: 2025 } },
      distinctions: ["High Honours", "Ranked 2nd of 13"],
    },
  ],
};
