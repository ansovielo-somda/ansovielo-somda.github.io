import type { Metadata } from "next";
import { absoluteUrl, OG_IMAGE_PATH } from "./site-config";
import type { Profile } from "./types";

const OG_IMAGE_SIZE = { width: 1200, height: 630 };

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
    robots: { index: true, follow: true },
    ...(googleVerification && { verification: { google: googleVerification } }),
  };
}
