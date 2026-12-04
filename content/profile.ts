import type { Organisation, Profile } from "@/lib/types";
import portraitImage from "@/assets/portrait-oval.webp";
import graduationImage from "@/assets/graduation.webp";

// Single source of truth for the portfolio text, taken from the CV (last updated July 2026).

const USMB: Organisation = {
  name: "University of Savoie Mont Blanc",
  unit: "IREGE – Institute for Research in Management and Economics",
  city: "Annecy",
};

const CLERMONT_AUVERGNE: Organisation = {
  name: "University of Clermont Auvergne",
  unit: "CERDI – Centre d’Études et de Recherches sur le Développement International",
  city: "Clermont-Ferrand",
};

const IAE_SAVOIE_MONT_BLANC: Organisation = {
  name: "IAE Savoie Mont Blanc – Graduate School of Management",
  city: "Annecy",
};

export const profile: Profile = {
  name: {
    display: "Christopher A. Somda",
    given: "Ansovielo",
    additional: "Christopher",
    family: "Somda",
    alternates: ["Ansovielo Christopher Somda", "A. Christopher Somda", "Christopher Somda", "Ansovielo Somda"],
    hero: {
      firstLine: { before: "Christ", portraitLetter: "o", after: "pher" },
      secondLine: "A. Somda",
    },
  },
  headline: "PhD Candidate in Energy Economics",
  tagline:
    "PhD candidate in energy economics at the University of Savoie Mont Blanc, researching household energy flexibility, decarbonisation and climate policy.",
  highlight: "Best Master’s Thesis Award, French Association of Energy Economists (2025)",
  bio: [
    "I am a PhD candidate in energy economics at the University of Savoie Mont Blanc (IREGE, Annecy). My dissertation analyses the behavioural and economic incentives behind household energy flexibility.",
    "My research sits at the crossroads of energy and environmental economics, climate and energy policy evaluation, and applied microeconometrics. My doctorate is funded by ADEME, the French Agency for Ecological Transition, and Solar Academy. I also work as a research engineer at IAE Savoie Mont Blanc.",
    "Before my PhD, I trained in development economics at CERDI, University of Clermont Auvergne, where I graduated second in my master’s cohort. During an internship at UNIDO in Vienna, I wrote a policy paper on the Global Biodiversity Framework Fund.",
  ],
  portrait: {
    image: portraitImage,
    alt: "Portrait of Christopher A. Somda wearing the CERDI graduation stole",
  },
  graduationPhoto: {
    image: graduationImage,
    alt: "Christopher A. Somda holding his Master’s diploma in Development Economics from CERDI, University of Clermont Auvergne",
  },
  affiliation: USMB,
  employer: IAE_SAVOIE_MONT_BLANC,
  researchInterests: [
    "Energy & environmental economics: household decarbonisation and energy demand",
    "Climate & energy policy evaluation",
    "Applied microeconometrics & quantitative methods",
  ],
  methods: [
    "Microeconometrics",
    "Discrete choice models",
    "Latent class analysis",
    "Copula models",
    "Causal inference",
    "Cross-sectional & panel data",
  ],
  software: ["R", "Python", "Stata", "LaTeX", "Excel"],
  languages: [
    { name: "English", level: "Full professional" },
    { name: "French", level: "Native" },
    { name: "Mooré", level: "Native" },
    { name: "Dagara", level: "Native" },
  ],
  contact: {
    email: "ansovielo.somda@univ-smb.fr",
    linkedin: "https://www.linkedin.com/in/ansovielo-christopher-somda/",
    website: "https://sites.google.com/view/ansovielo-christopher-somda",
    cvPath: "/Ansovielo-Christopher-Somda-CV.pdf",
  },
  research: [
    {
      label: "Doctoral dissertation",
      works: [
        {
          title: "Household Energy Flexibility: Analysis of Behavioral and Economic Incentives",
          venue: "University of Savoie Mont Blanc, IREGE",
          timeframe: { from: { year: 2025 }, expectedEnd: { year: 2028 } },
          note: "In progress",
        },
      ],
    },
    {
      label: "Master’s thesis",
      works: [
        {
          title: "Households’ Investment in Renewable Energy: Evidence from France",
          venue: "University of Clermont Auvergne, CERDI",
          timeframe: { at: { year: 2025 } },
          award: "F-AEE Best Master’s Thesis Award",
        },
      ],
    },
    {
      label: "Policy paper",
      works: [
        {
          title:
            "Strengthening Biodiversity through the Global Biodiversity Framework Fund (GBFF): UNIDO’s Position for Sustainable Ecosystems Management",
          venue: "UNIDO, Vienna",
          timeframe: { at: { year: 2024 } },
        },
      ],
    },
    {
      label: "Selected research projects",
      works: [
        {
          title: "Determinants of Bank Account Access in Burkina Faso: A Microeconometric Perspective",
          venue: "Microeconometrics project",
          timeframe: { at: { year: 2025 } },
        },
        {
          title: "Did Covid-19 Boost Online Shopping Among Women? Evidence from 2021 Federal Reserve Bank of Atlanta Data",
          venue: "Applied econometrics project",
          timeframe: { at: { year: 2025 } },
          note: "Co-authored",
        },
      ],
    },
  ],
  awards: [
    {
      title: "African Student Excellence Award, Gold Prize",
      issuer: "Prix d’Excellence de l’Étudiant Africain (PEEA)",
      timeframe: { at: { year: 2026, month: 6 } },
      amount: "€350",
    },
    {
      title: "Best Master’s Thesis Award (Research)",
      issuer: "French Association of Energy Economists (F-AEE)",
      timeframe: { at: { year: 2025, month: 12 } },
      amount: "€500",
    },
    {
      title: "Doctoral Scholarship",
      issuer: "ADEME (French Agency for Ecological Transition) & Solar Academy",
      timeframe: { from: { year: 2025 }, to: { year: 2028 } },
    },
    {
      title: "IDGT–SFRI Excellence Scholarship (CAP 20-25)",
      issuer: "University of Clermont Auvergne",
      timeframe: { at: { year: 2024, month: 3 } },
      amount: "€6,000",
    },
  ],
  talks: [
    {
      role: "Presenter",
      event: "PhD Workshop",
      organiser: "French Association of Environmental and Resource Economists (FAERE)",
      timeframe: { at: { year: 2026, month: 4 } },
    },
    {
      role: "Presenter",
      event: "Doctoral Seminar",
      organiser: "IREGE, University of Savoie Mont Blanc",
      timeframe: { at: { year: 2026, month: 4 } },
    },
    {
      role: "Participant & presenter",
      event: "Winter School",
      organiser: "European Association of Environmental and Resource Economists (EAERE)",
      timeframe: { at: { year: 2026, month: 3 } },
    },
    {
      role: "Participant",
      event: "Annual Conference",
      organiser: "French Association of Energy Economists (F-AEE)",
      timeframe: { at: { year: 2025, month: 12 } },
    },
  ],
  experience: [
    {
      role: "Research Engineer",
      organisation: IAE_SAVOIE_MONT_BLANC,
      timeframe: { from: { year: 2025, month: 10 }, to: "present" },
    },
    {
      role: "Research Assistant, Energy Flexibility",
      organisation: { name: "IREGE & Grenoble Applied Economics Lab (GAEL)", city: "Annecy & Grenoble" },
      timeframe: { from: { year: 2025, month: 2 }, to: { year: 2025, month: 7 } },
      project: "FlexTASE project",
    },
    {
      role: "Environment Policy Analyst Intern",
      organisation: { name: "United Nations Industrial Development Organization (UNIDO)", unit: "GEF Division", city: "Vienna" },
      timeframe: { from: { year: 2024, month: 6 }, to: { year: 2024, month: 9 } },
    },
    {
      role: "Tutor in Microeconomics & Quantitative Methods",
      organisation: { name: "University of Clermont Auvergne", city: "Clermont-Ferrand" },
      timeframe: { from: { year: 2022, month: 9 }, to: { year: 2024, month: 12 } },
    },
    {
      role: "Banking Officer (contract)",
      organisation: { name: "Société Générale – Private Banking", city: "Clermont-Ferrand" },
      timeframe: { at: { year: 2023, month: 7 } },
    },
  ],
  education: [
    {
      degree: "Ph.D.",
      field: "Energy Economics",
      organisation: USMB,
      timeframe: { from: { year: 2025 }, expectedEnd: { year: 2028 } },
      distinctions: ["Doctoral scholarship from ADEME & Solar Academy"],
    },
    {
      degree: "M.Sc.",
      field: "Development Economics (English track)",
      organisation: CLERMONT_AUVERGNE,
      timeframe: { from: { year: 2023 }, to: { year: 2025 } },
      distinctions: ["High Honours – Mention Très Bien", "Ranked 2nd of 13", "GPA 16.02/20"],
    },
    {
      degree: "B.Sc.",
      field: "Economic Policy Analysis",
      organisation: CLERMONT_AUVERGNE,
      timeframe: { from: { year: 2020 }, to: { year: 2023 } },
      distinctions: ["Honours – Mention Bien", "Ranked 4th of 66", "GPA 15.23/20"],
    },
  ],
};
