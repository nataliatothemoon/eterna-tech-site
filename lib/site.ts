/**
 * Global site configuration. Edit here, not in components.
 */
import { resolveDalaDariOrigin } from "./origins";

/** Primary public origin for canonical, Open Graph, sitemap and robots. */
export const PRIMARY_SITE_URL = "https://eternalabs.tech";

/**
 * Resolve the absolute site URL used by metadataBase / OG / sitemap / robots.
 * Override with NEXT_PUBLIC_SITE_URL when needed (e.g. a temporary staging host).
 * When unset, always defaults to https://eternalabs.tech — including production
 * builds — so Natalia does not need to set anything in Vercel for the grant domain.
 */
export function resolveSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const raw = fromEnv && fromEnv.length > 0 ? fromEnv : PRIMARY_SITE_URL;
  return raw.replace(/\/$/, "");
}

const resolvedSiteUrl = resolveSiteUrl();

export const site = {
  name: "ETERNA",
  company: "Eterna Tech",
  domain: "eternalabs.tech",
  url: resolvedSiteUrl,
  tagline: "A long-term knowledge institution for the world’s medicinal knowledge.",
  description:
    "ETERNA is a long-term knowledge institution building infrastructure to preserve, structure and connect the world’s medicinal knowledge across cultures and generations.",
  /**
   * Contact address used by the “follow the mission” call to action.
   * Override with NEXT_PUBLIC_CONTACT_EMAIL. The site has no backend and
   * never collects data itself; see README for adding a mailing-list provider.
   */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@eternalabs.tech",
} as const;

/**
 * Base-path mounted builds (see rewrites in next.config.ts). Dala Dari
 * defaults to the live kazakhtradmed-v2 origin; set DALA_DARI_ORIGIN=off to
 * hide it. Read at build time on the server; do not call from client components.
 */
export const dalaDariEnabled = Boolean(resolveDalaDariOrigin());

export type NavItem = { href: string; label: string };

/**
 * Contact email is only advertised when explicitly configured. The default
 * hello@ placeholder must not ship as if the mailbox exists.
 */
export const contactEmailConfigured = Boolean(
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim(),
);

/**
 * Nav order matches homepage scroll (IA v2). Absolute paths so subpages
 * deep-link correctly. Method is a destination page, not a home band.
 */
export function getNav(): NavItem[] {
  return [
    { href: "/#tools", label: "Tools" },
    { href: "/#mission", label: "Mission" },
    { href: "/#problems", label: "Problems" },
    { href: "/#atlas", label: "Atlas" },
    { href: "/#founder", label: "Founder" },
    { href: "/method", label: "Method" },
  ];
}
