import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader, Syne, Unbounded } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  /** Labels only — keep off the LCP critical path. */
  preload: false,
});

const serif = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  /** Normal only on the critical path; italic ships as a non-preloaded file. */
  style: ["normal", "italic"],
  weight: ["300", "400"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

/** Mission wordmark — below-fold; do not preload (LCP). Syne ExtraBold, OFL. */
const wordmark = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["800"],
  display: "swap",
  preload: false,
});

/** Runner-up Mission wordmark for A/B shots — Unbounded Bold, OFL. */
const wordmarkAlt = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
  preload: false,
});

const title = "ETERNA — A long-term institution for the world’s medicinal knowledge";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.company }],
  creator: site.company,
  publisher: site.company,
  keywords: [
    "ETERNA",
    "Eterna Tech",
    "medicinal knowledge",
    "traditional medicine",
    "knowledge preservation",
    "materia medica",
    "knowledge graph",
    "Living Knowledge Atlas",
    "ethnobotany",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#060807",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${serif.variable} ${wordmark.variable} ${wordmarkAlt.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
