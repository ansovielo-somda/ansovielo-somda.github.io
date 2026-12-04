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

  it("opens the CV's Dropbox page in a new tab from the header and the contact section", () => {
    const cvLinks = screen.getAllByRole("link", { name: /CV/ });
    expect(cvLinks).toHaveLength(2);
    for (const link of cvLinks) {
      const cvUrl = new URL(link.getAttribute("href")!);
      expect(cvUrl.hostname).toBe("www.dropbox.com");
      // dl=1 would make Dropbox send the file straight away instead of showing its page.
      expect(cvUrl.searchParams.get("dl")).toBe("0");
      expect(link).toHaveAttribute("target", "_blank");
    }
  });

  it("promises no download, since the CV opens on Dropbox", () => {
    expect(screen.queryByRole("link", { name: /download/i })).toBeNull();
  });

  it("titles each section by name alone, without a number", () => {
    expect(screen.queryAllByText(/^0\d$/)).toHaveLength(0);
  });

  it("publishes the ProfilePage structured data", () => {
    const script = document.querySelector('script[type="application/ld+json"]');
    expect(JSON.parse(script!.textContent!)["@type"]).toBe("ProfilePage");
  });
});
