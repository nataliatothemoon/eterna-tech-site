/**
 * Global site configuration. Edit here, not in components.
 */
export const site = {
  name: "ETERNA",
  company: "Eterna Tech",
  domain: "eternalabs.tech",
  url: "https://eternalabs.tech",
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

export const nav = [
  { href: "#why", label: "Why" },
  { href: "#atlas", label: "Atlas" },
  { href: "#architecture", label: "Architecture" },
  { href: "#initiatives", label: "Initiatives" },
  { href: "#methodology", label: "Methodology" },
  { href: "#vision", label: "Vision" },
  { href: "#founder", label: "Founder" },
] as const;
