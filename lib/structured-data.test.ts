import { buildProfilePageJsonLd } from "./structured-data";
import { profileFixture } from "@/tests/profile-fixture";

const SITE_URL = "https://example.github.io/portfolio";

describe("buildProfilePageJsonLd", () => {
  const jsonLd = buildProfilePageJsonLd(profileFixture, SITE_URL);
  const person = jsonLd.mainEntity;

  it("describes a profile page about one person", () => {
    expect(jsonLd["@context"]).toBe("https://schema.org");
    expect(jsonLd["@type"]).toBe("ProfilePage");
    expect(jsonLd.url).toBe(`${SITE_URL}/`);
    expect(person["@type"]).toBe("Person");
  });

  it("gives every name Google may be searched with", () => {
    expect(person.name).toBe("Jane Q. Doe");
    expect(person.givenName).toBe("Jane");
    expect(person.additionalName).toBe("Quinn");
    expect(person.familyName).toBe("Doe");
    expect(person.alternateName).toEqual(["Jane Quinn Doe", "J. Q. Doe"]);
  });

  it("links the official profiles and the e-mail address", () => {
    expect(person.sameAs).toEqual(["https://www.linkedin.com/in/jane-doe/", "https://sites.google.com/view/jane-doe"]);
    expect(person.email).toBe("mailto:jane@example.org");
  });

  it("states the current affiliation, employer and schools attended", () => {
    expect(person.affiliation).toEqual({
      "@type": "CollegeOrUniversity",
      name: "University of Testing",
      url: "https://testing.example.edu/",
      department: { "@type": "Organization", name: "Lab of Examples", url: "https://lab.example.edu/" },
    });
    expect(person.worksFor).toEqual({ "@type": "Organization", name: "Testing School of Management" });
    expect(person.alumniOf).toEqual([{ "@type": "CollegeOrUniversity", name: "University of Elsewhere" }]);
  });

  it("lists research topics, awards and languages", () => {
    expect(person.knowsAbout).toEqual(["Energy economics", "Microeconometrics"]);
    expect(person.award).toEqual(["Best Thesis Award – Society of Examples & Example Fund (Dec. 2025)"]);
    expect(person.knowsLanguage).toEqual(["English", "French"]);
  });

  it("uses absolute URLs for the page and the portrait", () => {
    expect(person.url).toBe(`${SITE_URL}/`);
    expect(person.image).toBe(`${SITE_URL}/og-image.jpg`);
  });
});
