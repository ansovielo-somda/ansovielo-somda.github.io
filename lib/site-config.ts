/** The public address, e.g. https://<user>.github.io/<repository>. The deploy workflow sets it. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const OG_IMAGE_PATH = "/og-image.jpg";
export const FAVICON_PATH = "/favicon.ico";
export const PNG_ICON_PATH = "/icon.png";
export const APPLE_ICON_PATH = "/apple-icon.png";

/** Absolute URL for metadata, sitemap and structured data. */
export function absoluteUrl(path: string, siteUrl: string = SITE_URL): string {
  return `${siteUrl}${path}`;
}

/** Prefix a file in /public so it resolves under the GitHub Pages project path. */
export function withBasePath(path: string): string {
  return `${BASE_PATH}${path}`;
}
