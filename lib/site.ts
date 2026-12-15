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

/**
 * Base-path mounted builds (see rewrites in next.config.ts). Dala Dari is only
 * live once DALA_DARI_ORIGIN is set, so it is only linked then. Read at build
 * time on the server; do not call from client components.
 */
export const dalaDariEnabled = Boolean(process.env.DALA_DARI_ORIGIN?.trim());

export type NavItem = { href: string; label: string };

export function getNav(): NavItem[] {
  return [
    { href: "#why", label: "Why" },
    { href: "#atlas", label: "Atlas" },
    { href: "#architecture", label: "Architecture" },
    { href: "#initiatives", label: "Initiatives" },
    { href: "/lingua-map", label: "Lingua Map" },
    ...(dalaDariEnabled ? [{ href: "/dala-dari", label: "Dala Dari" }] : []),
    { href: "#methodology", label: "Methodology" },
    { href: "#vision", label: "Vision" },
    { href: "#founder", label: "Founder" },
  ];
}
