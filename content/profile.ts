import type { LinkedName, Organisation, Profile } from "@/lib/types";
import portraitImage from "@/assets/portrait-oval.webp";
import graduationImage from "@/assets/graduation.webp";

// Single source of truth for the portfolio text, taken from the CV (last updated July 2026).
// Working papers, the dissertation abstract, supervisors and links come from his Google Site (December 2026).
// Short acronyms use a non-breaking hyphen (U+2011) so they never split across two lines.

const USMB: Organisation = {
  name: "University of Savoie Mont Blanc",
  url: "https://www.univ-smb.fr/en/",
  unit: {
    name: "IREGE – Institute for Research in Management and Economics",
    url: "https://www.irege.univ-smb.fr/en/management-economic-research-institute/",
  },
  city: "Annecy",
};

const CLERMONT_AUVERGNE: Organisation = {
  name: "University of Clermont Auvergne",
  url: "https://economie.uca.fr/",
  unit: {
    name: "CERDI – Centre d’Études et de Recherches sur le Développement International",
    url: "https://cerdi.uca.fr/english-version",
  },
  city: "Clermont-Ferrand",
};

const PHD_SUPERVISORS: LinkedName[] = [
  { name: "Dorothée Charlier", url: "https://sites.google.com/site/dorotheecharlier/home" },
  { name: "Anna Risch", url: "https://sites.google.com/view/annarisch" },
];

const F_AEE = { name: "French Association of Energy Economists (F‑AEE)", url: "https://www.faee.fr/en/" };

const IAE_SAVOIE_MONT_BLANC: Organisation = {
  name: "IAE Savoie Mont Blanc – Graduate School of Management",
  city: "Annecy",
};

export const profile: Profile = {
  name: {
    display: "Ansovielo Christopher SOMDA",
    given: "Ansovielo",
    additional: "Christopher",
    family: "Somda",
    alternates: ["Christopher A. Somda", "A. Christopher Somda", "Christopher Somda", "Ansovielo Somda"],
    hero: {
      lineAbove: "Ansovielo",
      portraitLine: { before: "Christ", portraitLetter: "o", after: "pher" },
      lineBelow: "SOMDA",
    },
  },
  seo: {
    title: "Ansovielo Christopher SOMDA — PhD Candidate, Energy Economics",
    description:
      "Ansovielo Christopher SOMDA, PhD candidate in energy economics (University of Savoie Mont Blanc): household energy flexibility, decarbonisation, climate policy.",
  },
  headline: "PhD Candidate in Energy Economics",
  tagline:
    "PhD candidate in energy economics at the University of Savoie Mont Blanc, researching household energy flexibility, decarbonisation and climate policy.",
  bio: [
    "I am a PhD candidate in energy economics at the University of Savoie Mont Blanc (IREGE, Annecy). My dissertation analyses the behavioural and economic incentives behind household energy flexibility.",
    "My research sits at the crossroads of energy and environmental economics, climate and energy policy evaluation, and applied microeconometrics. My doctorate is funded by ADEME, the French Agency for Ecological Transition, and Solar Academy. I also work as a research engineer at IAE Savoie Mont Blanc.",
    "Before my PhD, I trained in development economics at CERDI, University of Clermont Auvergne, where I graduated second in my master’s cohort. During an internship at UNIDO in Vienna, I wrote a policy paper on the Global Biodiversity Framework Fund.",
  ],
  portrait: {
    image: portraitImage,
    alt: "Portrait of Ansovielo Christopher SOMDA wearing the CERDI graduation stole",
  },
  graduationPhoto: {
    image: graduationImage,
    alt: "Ansovielo Christopher SOMDA holding his Master’s diploma in Development Economics from CERDI, University of Clermont Auvergne",
    caption: "Master’s graduation, CERDI – University of Clermont Auvergne.",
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
    // dl=1 makes Dropbox send the PDF itself rather than its preview page, as the "Download CV" links promise.
    cvUrl:
      "https://www.dropbox.com/scl/fi/doehm6yx2y38fkbyz2s73/CV_Ansovielo_Christopher_SOMDA.pdf?rlkey=67n4xi807p4enip8njcj9u92f&st=hh6zs8jx&e=1&dl=1",
  },
  research: [
    {
      label: "Doctoral dissertation",
      works: [
        {
          title: "Household Energy Flexibility: Analysis of Behavioral and Economic Incentives",
          venue: "University of Savoie Mont Blanc, IREGE",
          timeframe: { from: { year: 2025 }, expectedEnd: { year: 2028 } },
          status: "In progress",
          supervisors: PHD_SUPERVISORS,
          abstract:
            "This project investigates energy sufficiency in the private residential sector, exploring how “bien vivre” (well-being) can coexist with reduced energy consumption. Using empirical and experimental approaches, I analyse the impact of behavioural nudges (consumption visualisation, social comparisons) and socio-economic structures (pricing and tax policies) on household decisions. The ultimate goal is to design public policy recommendations that harmonise long-term energy-efficient investments with the economic and social realities of households.",
        },
      ],
    },
    {
      label: "Working papers",
      works: [
        {
          title: "Saving and Shifting: Do Households Treat Energy Sufficiency and Flexibility as Complements?",
          venue: "IREGE, University of Savoie Mont Blanc",
          timeframe: { at: { year: 2026 } },
          status: "Working paper",
        },
        {
          title: "Motivational Bundles and Household Energy Investments: Evidence from France",
          venue: "IREGE, University of Savoie Mont Blanc",
          timeframe: { at: { year: 2026 } },
          status: "Working paper",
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
          award: { name: "F‑AEE Best Master’s Thesis Award", url: "https://www.faee.fr/fr/2/id/108" },
        },
      ],
    },
    {
      label: "Policy paper",
      works: [
        {
          title:
            "Strengthening Biodiversity through the Global Biodiversity Framework Fund (GBFF): UNIDO’s Position for Sustainable Ecosystems Management",
          venue: "UNIDO policy paper, Vienna",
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
          coauthors: [{ name: "Daravuth Den", url: "https://www.linkedin.com/in/daravuth-den-576336223" }],
        },
      ],
    },
  ],
  awards: [
    {
      title: "African Student Excellence Award, Gold Prize",
      issuers: [{ name: "Prix d’Excellence de l’Étudiant Africain (PEEA)", url: "https://africaexcellenceawards.org/" }],
      timeframe: { at: { year: 2026, month: 6 } },
      amount: "€350",
    },
    {
      title: "Best Master’s Thesis Award (Research)",
      issuers: [F_AEE],
      timeframe: { at: { year: 2025, month: 12 } },
      amount: "€500",
      announcement: "https://www.faee.fr/fr/2/id/108",
    },
    {
      title: "Doctoral Scholarship",
      issuers: [
        { name: "ADEME (French Agency for Ecological Transition)", url: "https://www.ademe.fr/en/frontpage/" },
        { name: "Solar Academy", url: "https://www.univ-smb.fr/solaracademy/solar-academy-curriculum/" },
      ],
      timeframe: { from: { year: 2025 }, to: { year: 2028 } },
    },
    {
      title: "IDGT–SFRI Excellence Scholarship (CAP 20‑25)",
      issuers: [{ name: "University of Clermont Auvergne", url: "https://economie.uca.fr/" }],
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
      organiser: "French Association of Energy Economists (F‑AEE)",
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
      project: { name: "FlexTASE project", url: "https://www.pepr-tase.fr/en/projet/flextase_en/" },
    },
    {
      role: "Environment Policy Analyst Intern",
      organisation: {
        name: "United Nations Industrial Development Organization (UNIDO)",
        url: "https://www.unido.org/",
        unit: { name: "GEF Division" },
        city: "Vienna",
      },
      timeframe: { from: { year: 2024, month: 6 }, to: { year: 2024, month: 9 } },
    },
    {
      role: "Tutor in Microeconomics & Quantitative Methods",
      organisation: { name: "University of Clermont Auvergne", url: "https://economie.uca.fr/", city: "Clermont-Ferrand" },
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
      funding: "Doctoral scholarship from ADEME & Solar Academy",
      supervisors: PHD_SUPERVISORS,
    },
    {
      degree: "M.Sc.",
      field: "Development Economics (English track)",
      organisation: CLERMONT_AUVERGNE,
      timeframe: { from: { year: 2023 }, to: { year: 2025 } },
      honours: "High Honours – Mention Très Bien (Distinction)",
      rank: { position: 2, cohort: 13 },
      gpa: { score: 16.02, scale: 20 },
    },
    {
      degree: "B.Sc.",
      field: "Economic Policy Analysis",
      organisation: CLERMONT_AUVERGNE,
      timeframe: { from: { year: 2020 }, to: { year: 2023 } },
      honours: "Honours – Mention Bien (Merit)",
      rank: { position: 4, cohort: 66 },
      gpa: { score: 15.23, scale: 20 },
    },
  ],
};
