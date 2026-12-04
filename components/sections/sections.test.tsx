import { render, screen, within } from "@testing-library/react";
import { profileFixture } from "@/tests/profile-fixture";
import { AboutSection } from "./about-section";
import { ResearchSection } from "./research-section";
import { AwardsSection } from "./awards-section";
import { ExperienceSection } from "./experience-section";
import { EducationSection } from "./education-section";
import { ContactSection } from "./contact-section";

describe("AboutSection", () => {
  beforeEach(() => render(<AboutSection profile={profileFixture} />));

  it("tells who the person is", () => {
    expect(screen.getByRole("heading", { level: 2, name: /About/ })).toBeInTheDocument();
    expect(screen.getByText("I study energy.")).toBeInTheDocument();
    expect(screen.getByText("I trained in economics.")).toBeInTheDocument();
  });

  it("lists research interests, methods, software and languages", () => {
    expect(screen.getByText("Microeconometrics")).toBeInTheDocument();
    expect(screen.getByText("Discrete choice models")).toBeInTheDocument();
    expect(screen.getByText(/R · Stata/)).toBeInTheDocument();
    expect(screen.getByText("Full professional")).toBeInTheDocument();
  });
});

describe("ResearchSection", () => {
  beforeEach(() => render(<ResearchSection research={profileFixture.research} />));

  it("groups works under their kind", () => {
    expect(screen.getByRole("heading", { level: 3, name: "Master's thesis" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Selected research projects" })).toBeInTheDocument();
  });

  it("shows each work with its venue, date, note and award", () => {
    const thesis = screen.getByRole("heading", { level: 4, name: "Household Energy Choices" }).closest("article")!;
    expect(within(thesis).getByText(/University of Elsewhere/)).toBeInTheDocument();
    expect(within(thesis).getByText("2025")).toBeInTheDocument();
    expect(within(thesis).getByRole("link", { name: /Best Thesis Award/ })).toHaveAttribute("href", "https://society.example.org/award");

    const project = screen.getByRole("heading", { level: 4, name: "Bank Access" }).closest("article")!;
    expect(within(project).getByText("Draft")).toBeInTheDocument();
  });

  it("credits co-authors with a link to their profile", () => {
    expect(screen.getByRole("link", { name: "Sam Coauthor" })).toHaveAttribute("href", "https://www.linkedin.com/in/sam-coauthor");
  });

  it("names the supervisors under a visible label and keeps the abstract folded until asked for", () => {
    const thesis = screen.getByRole("heading", { level: 4, name: "Household Energy Choices" }).closest("article")!;
    expect(within(thesis).getByRole("term")).toHaveTextContent("Supervisors");
    expect(within(thesis).getByRole("definition")).toHaveTextContent("Ada Lovelace and Alan Turing");
    expect(within(thesis).getByRole("link", { name: "Ada Lovelace" })).toHaveAttribute("href", "https://ada.example.org/");
    const abstract = screen.getByText("This thesis studies how households choose energy.");
    expect(abstract.closest("details")).not.toHaveAttribute("open");
  });
});

describe("AwardsSection", () => {
  beforeEach(() => render(<AwardsSection awards={profileFixture.awards} talks={profileFixture.talks} />));

  it("lists each award with its issuer, date and amount", () => {
    const award = screen.getByRole("heading", { level: 3, name: "Best Thesis Award" }).closest("li")!;
    expect(within(award).getByRole("link", { name: "Society of Examples" })).toHaveAttribute("href", "https://society.example.org/");
    expect(within(award).getByText("Example Fund")).toBeInTheDocument();
    expect(within(award).getByRole("link", { name: /announcement/i })).toHaveAttribute("href", "https://society.example.org/award");
    expect(within(award).getByText(/Dec\. 2025/)).toBeInTheDocument();
    expect(within(award).getByText(/€500/)).toBeInTheDocument();
  });

  it("lists talks and conferences", () => {
    expect(screen.getByText(/PhD Workshop/)).toBeInTheDocument();
    expect(screen.getByText(/Example Association/)).toBeInTheDocument();
  });
});

describe("ExperienceSection", () => {
  it("shows each position with its organisation and dates", () => {
    render(<ExperienceSection experience={profileFixture.experience} />);
    expect(screen.getByRole("heading", { level: 3, name: "Research Engineer" })).toBeInTheDocument();
    expect(screen.getByText(/Testing School of Management/)).toBeInTheDocument();
    expect(screen.getByText("Oct. 2025 – present")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "FlexExample project" })).toHaveAttribute("href", "https://project.example.org/");
  });
});

describe("EducationSection", () => {
  beforeEach(() => render(<EducationSection education={profileFixture.education} graduationPhoto={profileFixture.graduationPhoto} />));

  it("shows each degree with its school, dates and distinctions", () => {
    expect(screen.getByRole("heading", { level: 3, name: /M\.Sc\. Development Economics/ })).toBeInTheDocument();
    expect(screen.getByText(/University of Elsewhere/)).toBeInTheDocument();
    expect(screen.getByText("2023 – 2025")).toBeInTheDocument();
  });

  it("names the supervisors of a degree, with a link to their page when they have one", () => {
    expect(screen.getByText("Supervisors")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ada Lovelace" })).toHaveAttribute("href", "https://ada.example.org/");
    expect(screen.getByText("Alan Turing")).toBeInTheDocument();
  });

  it("brings out honours, rank and grade average", () => {
    expect(screen.getByText("High Honours")).toBeInTheDocument();
    expect(screen.getByText("2nd of 13")).toBeInTheDocument();
    expect(screen.getByText("16.02/20")).toBeInTheDocument();
  });

  it("shows the graduation photo as evidence", () => {
    expect(screen.getByAltText("Jane Q. Doe at graduation")).toBeInTheDocument();
  });
});

describe("ContactSection", () => {
  it("gives the e-mail address, LinkedIn profile and CV", () => {
    render(<ContactSection contact={profileFixture.contact} />);
    expect(screen.getByRole("link", { name: /jane@example\.org/ })).toHaveAttribute("href", "mailto:jane@example.org");
    expect(screen.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", "https://www.linkedin.com/in/jane-doe/");
    expect(screen.getByRole("link", { name: /CV/ })).toHaveAttribute("href", "https://files.example.org/jane-doe-cv.pdf");
  });
});
