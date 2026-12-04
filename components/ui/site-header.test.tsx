import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SiteHeader } from "./site-header";
import { SECTIONS, type SectionId } from "@/lib/sections";

function renderHeader() {
  render(<SiteHeader brand="J. Q. Doe" homeLabel="Jane Q. Doe, back to top" cvHref="/cv.pdf" />);
  return { menuButton: screen.getByRole("button", { name: /menu/i }) };
}

describe("SiteHeader", () => {
  it("links every section from the main navigation", () => {
    renderHeader();
    const nav = screen.getByRole("navigation", { name: "Main" });
    const hrefs = within(nav).getAllByRole("link").map((link) => link.getAttribute("href"));
    expect(hrefs).toEqual(SECTIONS.map(({ id }) => `#${id}`));
  });

  it("offers the CV as a download", () => {
    renderHeader();
    const cvLinks = screen.getAllByRole("link", { name: /CV/ });
    expect(cvLinks[0]).toHaveAttribute("href", "/cv.pdf");
  });

  it("opens and closes the mobile menu with the menu button", async () => {
    const { menuButton } = renderHeader();
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("navigation", { name: "Mobile" })).not.toBeInTheDocument();

    await userEvent.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("navigation", { name: "Mobile" })).toBeInTheDocument();

    await userEvent.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the mobile menu with Escape and gives focus back to the menu button", async () => {
    const { menuButton } = renderHeader();
    await userEvent.click(menuButton);
    within(screen.getByRole("navigation", { name: "Mobile" })).getByRole("link", { name: "About" }).focus();
    await userEvent.keyboard("{Escape}");
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(menuButton).toHaveFocus();
  });

  it("closes the mobile menu when the visitor taps outside it", async () => {
    const { menuButton } = renderHeader();
    await userEvent.click(menuButton);
    await userEvent.click(document.body);
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("navigation", { name: "Mobile" })).not.toBeInTheDocument();
  });

  it("keeps the mobile menu open while the visitor uses it", async () => {
    const { menuButton } = renderHeader();
    await userEvent.click(menuButton);
    await userEvent.click(screen.getByRole("navigation", { name: "Mobile" }));
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
  });

  it("closes the mobile menu once a section is chosen", async () => {
    const { menuButton } = renderHeader();
    await userEvent.click(menuButton);
    const mobileNav = screen.getByRole("navigation", { name: "Mobile" });
    await userEvent.click(within(mobileNav).getByRole("link", { name: "Research" }));
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });
});

describe("SiteHeader current section", () => {
  const FAR_BELOW = 5000;
  let tops: Partial<Record<SectionId, number>> = {};

  // jsdom lays nothing out: each section reports the top edge the test gives it, on a long page.
  beforeEach(() => {
    SECTIONS.forEach(({ id }) => {
      const section = document.createElement("section");
      section.id = id;
      section.getBoundingClientRect = () => ({ top: tops[id] ?? FAR_BELOW }) as DOMRect;
      document.body.appendChild(section);
    });
    Object.defineProperty(document.documentElement, "scrollHeight", { configurable: true, value: 20000 });
  });

  afterEach(() => {
    SECTIONS.forEach(({ id }) => document.getElementById(id)?.remove());
    Reflect.deleteProperty(document.documentElement, "scrollHeight");
    tops = {};
  });

  const linkIn = (navigation: string, name: string) =>
    within(screen.getByRole("navigation", { name: navigation })).getByRole("link", { name });

  it("marks no section while the hero is on screen", () => {
    renderHeader();
    const nav = screen.getByRole("navigation", { name: "Main" });
    within(nav).getAllByRole("link").forEach((link) => expect(link).not.toHaveAttribute("aria-current"));
  });

  it("marks the section being read in both navigations and follows the scroll", async () => {
    tops = { about: -900, research: 120 };
    const { menuButton } = renderHeader();
    expect(linkIn("Main", "Research")).toHaveAttribute("aria-current", "true");
    expect(linkIn("Main", "About")).not.toHaveAttribute("aria-current");

    tops = { about: -2000, research: -1000, awards: 100 };
    fireEvent.scroll(window);
    await waitFor(() => expect(linkIn("Main", "Awards & impact")).toHaveAttribute("aria-current", "true"));
    expect(linkIn("Main", "Research")).not.toHaveAttribute("aria-current");

    await userEvent.click(menuButton);
    expect(linkIn("Mobile", "Awards & impact")).toHaveAttribute("aria-current", "true");
  });
});
