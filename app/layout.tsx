import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { profile } from "@/content/profile";
import { buildMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site-config";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
  display: "swap",
});
const sourceSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans", display: "swap" });

export const metadata: Metadata = buildMetadata(profile, SITE_URL, process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION);

export const viewport: Viewport = { themeColor: "#96bfe6" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sourceSerif.variable} ${sourceSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
