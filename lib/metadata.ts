import type { Metadata } from "next";
import { absoluteUrl, APPLE_ICON_PATH, FAVICON_PATH, OG_IMAGE_PATH, PNG_ICON_PATH, withBasePath } from "./site-config";
import type { Profile } from "./types";

const OG_IMAGE_SIZE = { width: 1200, height: 630 };

// Declared by hand: under a GitHub Pages base path, Next's app/favicon.ico convention emits no <link> at all.
const ICONS: Metadata["icons"] = {
  icon: [
    { url: withBasePath(FAVICON_PATH), sizes: "16x16 32x32 48x48", type: "image/x-icon" },
    { url: withBasePath(PNG_ICON_PATH), sizes: "192x192", type: "image/png" },
  ],
  apple: [{ url: withBasePath(APPLE_ICON_PATH), sizes: "180x180", type: "image/png" }],
};

/** Page metadata for Google and link previews (LinkedIn, X, messaging apps). */
export function buildMetadata(profile: Profile, siteUrl: string, googleVerification?: string): Metadata {
  const pageUrl = absoluteUrl("/", siteUrl);
  const image = { url: absoluteUrl(OG_IMAGE_PATH, siteUrl), ...OG_IMAGE_SIZE, alt: profile.portrait.alt };

  return {
    title: profile.seo.title,
    description: profile.seo.description,
    authors: [{ name: profile.name.display, url: pageUrl }],
    alternates: { canonical: pageUrl },
    openGraph: {
      type: "profile",
      url: pageUrl,
      title: profile.seo.title,
      description: profile.seo.description,
      siteName: profile.name.display,
      locale: "en_GB",
      firstName: profile.name.given,
      lastName: profile.name.family,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: profile.seo.title, description: profile.seo.description, images: [image.url] },
    icons: ICONS,
    robots: { index: true, follow: true },
    ...(googleVerification && { verification: { google: googleVerification } }),
  };
}
