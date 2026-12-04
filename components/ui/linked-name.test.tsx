import { render, screen } from "@testing-library/react";
import { LinkedName, LinkedNameList, OrganisationLine } from "./linked-name";

describe("LinkedName", () => {
  it("links the name to its page in a new tab", () => {
    render(<LinkedName value={{ name: "CERDI", url: "https://cerdi.example.org/" }} />);
    const link = screen.getByRole("link", { name: "CERDI" });
    expect(link).toHaveAttribute("href", "https://cerdi.example.org/");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("shows plain text when there is no page", () => {
    render(<LinkedName value={{ name: "Example Fund" }} />);
    expect(screen.getByText("Example Fund")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});

describe("OrganisationLine", () => {
  it("joins name, unit and city, linking each part that has a page", () => {
    const { container } = render(
      <OrganisationLine
        organisation={{ name: "University", url: "https://u.example.edu/", unit: { name: "Lab", url: "https://lab.example.edu/" }, city: "Town" }}
      />,
    );
    expect(container).toHaveTextContent("University, Lab, Town");
    expect(screen.getByRole("link", { name: "University" })).toHaveAttribute("href", "https://u.example.edu/");
    expect(screen.getByRole("link", { name: "Lab" })).toHaveAttribute("href", "https://lab.example.edu/");
  });
});

describe("LinkedNameList", () => {
  it("writes names as A, B and C", () => {
    const { container } = render(<LinkedNameList names={[{ name: "Ada" }, { name: "Alan", url: "https://alan.example.org/" }, { name: "Grace" }]} />);
    expect(container).toHaveTextContent("Ada, Alan and Grace");
    expect(screen.getByRole("link", { name: "Alan" })).toBeInTheDocument();
  });

  it("writes a single name on its own", () => {
    const { container } = render(<LinkedNameList names={[{ name: "Ada" }]} />);
    expect(container).toHaveTextContent(/^Ada$/);
  });
});
