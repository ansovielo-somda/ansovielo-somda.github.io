import { buildMetadata } from "./metadata";
import { profileFixture } from "@/tests/profile-fixture";
import { profile } from "@/content/profile";

const SITE_URL = "https://example.github.io/portfolio";
const GOOGLE_SNIPPET_MAX_LENGTH = 160;

describe("buildMetadata", () => {
  const metadata = buildMetadata(profileFixture, SITE_URL);

  it("uses the SEO title and description", () => {
    expect(metadata.title).toBe("Jane Q. Doe — Energy Economist");
    expect(metadata.description).toBe("Jane Q. Doe, PhD candidate in energy economics.");
  });

  it("declares the absolute canonical address", () => {
    expect(metadata.alternates?.canonical).toBe(`${SITE_URL}/`);
  });

  it("describes a profile for link previews, with an absolute image", () => {
    expect(metadata.openGraph).toMatchObject({
      type: "profile",
      firstName: "Jane",
      lastName: "Doe",
      url: `${SITE_URL}/`,
      images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
    });
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image" });
  });

  it("declares the favicon for tabs and Google, and the home-screen icon, as files in /public", () => {
    expect(metadata.icons).toEqual({
      icon: [
        { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
        { url: "/icon.png", sizes: "192x192", type: "image/png" },
      ],
      apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    });
  });

  it("adds the Google Search Console token only when one is given", () => {
    expect(metadata.verification).toBeUndefined();
    expect(buildMetadata(profileFixture, SITE_URL, "abc123").verification).toEqual({ google: "abc123" });
  });

  it("keeps the real description short enough for Google snippets", () => {
    expect(profile.seo.description.length).toBeLessThanOrEqual(GOOGLE_SNIPPET_MAX_LENGTH);
  });
});
