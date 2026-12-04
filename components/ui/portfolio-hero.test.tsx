import { render, screen } from "@testing-library/react";
import { PortfolioHero } from "./portfolio-hero";
import { profileFixture } from "@/tests/profile-fixture";

describe("PortfolioHero", () => {
  beforeEach(() => render(<PortfolioHero profile={profileFixture} />));

  it("names the person in the only level-one heading", () => {
    expect(screen.getByRole("heading", { level: 1 })).toHaveAccessibleName("Jane Q. Doe");
  });

  it("keeps the name as real text for search engines", () => {
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Jane Q. Doe");
  });

  it("shows the portrait inside the name with a description", () => {
    expect(screen.getByAltText("Portrait of Jane Q. Doe")).toBeInTheDocument();
  });

  it("states the role and the main distinction", () => {
    expect(screen.getByText("Studying household energy demand.")).toBeInTheDocument();
    expect(screen.getByText("Best Thesis Award 2025")).toBeInTheDocument();
  });

  it("leads on to the About section", () => {
    expect(screen.getByRole("link", { name: /discover/i })).toHaveAttribute("href", "#about");
  });
});
