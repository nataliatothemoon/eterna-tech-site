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

/**
 * Contact email is only advertised when explicitly configured. The default
 * hello@ placeholder must not ship as if the mailbox exists.
 */
export const contactEmailConfigured = Boolean(
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim(),
);

export function getNav(): NavItem[] {
  return [
    { href: "#why", label: "Mission" },
    { href: "#atlas", label: "Atlas" },
    { href: "#builds", label: "Work" },
    { href: "/lingua-map", label: "Lingua Map" },
    ...(dalaDariEnabled ? [{ href: "/dala-dari", label: "Dala Dari" }] : []),
    { href: "#methodology", label: "Method" },
    { href: "#founder", label: "Founder" },
  ];
}
