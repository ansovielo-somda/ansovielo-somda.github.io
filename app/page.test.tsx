import { render, screen } from "@testing-library/react";
import Home from "./page";
import { SECTIONS } from "@/lib/sections";

describe("Home page", () => {
  beforeEach(() => render(<Home />));

  it("has exactly one level-one heading, the person's name", () => {
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveAccessibleName("Ansovielo Christopher SOMDA");
  });

  it("names the person in full in the header", () => {
    expect(screen.getByRole("link", { name: /back to top/ })).toHaveTextContent("Ansovielo Christopher SOMDA");
  });

  it("has a section for every navigation link", () => {
    for (const { id } of SECTIONS) {
      expect(document.getElementById(id)).not.toBeNull();
    }
  });

  it("downloads the CV kept on Dropbox from the header and the contact section", () => {
    const cvLinks = screen.getAllByRole("link", { name: /CV/ });
    expect(cvLinks).toHaveLength(2);
    for (const link of cvLinks) {
      const cvUrl = new URL(link.getAttribute("href")!);
      expect(cvUrl.hostname).toBe("www.dropbox.com");
      // Without dl=1 Dropbox shows its own preview page instead of sending the PDF.
      expect(cvUrl.searchParams.get("dl")).toBe("1");
    }
  });

  it("titles each section by name alone, without a number", () => {
    expect(screen.queryAllByText(/^0\d$/)).toHaveLength(0);
  });

  it("publishes the ProfilePage structured data", () => {
    const script = document.querySelector('script[type="application/ld+json"]');
    expect(JSON.parse(script!.textContent!)["@type"]).toBe("ProfilePage");
  });
});
