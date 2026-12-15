# ETERNA — eternalabs.tech

The public website for **ETERNA**, a long-term knowledge institution building infrastructure to preserve, structure and connect the world's medicinal knowledge across cultures and generations. Built and operated by **Eterna Tech**.

> "AI is the enabler. Knowledge is the foundation."

This repository contains **Website v1**: a single, statically generated homepage.

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS v4 with design tokens in `app/globals.css`
- [`lucide-react`](https://lucide.dev) icons (the only runtime dependency beyond Next/React)
- Fonts via `next/font/google`: Newsreader (serif headlines), Geist (body), Geist Mono (technical labels)
- No database, no API routes, no analytics, no cookies. This site collects no data; `/lingua-map` is a separate app with its own privacy statement.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build (statically prerenders the homepage)
npm run start      # serve the production build
npm run lint       # ESLint
npx tsc --noEmit   # type check
```

## Configuration

| Variable                    | Default                  | Purpose                                                  |
| --------------------------- | ------------------------ | -------------------------------------------------------- |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `hello@eternalabs.tech`  | Address used by the "Follow the mission" call to action. |
| `LINGUA_MAP_ORIGIN`         | `https://lingua-map-v3.vercel.app` | Deployment that `/lingua-map` is rewritten to.   |
| `DALA_DARI_ORIGIN`          | `https://kazakhtradmed-v2.vercel.app` | Deployment that `/dala-dari` is rewritten to. Override to change origin, or set `off` to disable. Build-time; redeploy after changing. |

Copy `.env.example` to `.env.local` to override. Other site-wide constants (name, domain, nav) live in `lib/site.ts`.

## Deploy

The site is fully static, so it deploys anywhere that runs Next.js.

### Vercel (recommended)

1. Push this repository to GitHub.
2. In Vercel, **Add New → Project**, import the repository. The Next.js preset needs no changes.
3. Optionally set `NEXT_PUBLIC_CONTACT_EMAIL` under **Settings → Environment Variables**.
4. Under **Settings → Domains**, add `eternalabs.tech` (and `www.eternalabs.tech` redirecting to it) and follow the DNS instructions.

Or with the CLI: `npx vercel` for a preview, `npx vercel --prod` for production.

### Other hosts

Run `npm run build` then `npm run start` behind a reverse proxy, or build a container around those two commands. Node 20.9+ is required.

### Subpages (rewrites)

`/lingua-map` and `/dala-dari` are separate Next.js apps (built with `basePath` set to the same path) proxied through rewrites in `next.config.ts`. `/lingua-map` is exempt from the site-wide `camera=()` Permissions-Policy so the tongue capture works. See `docs/features/flagship-builds-subpages.md`.

### Pre-launch checklist

- [ ] Confirm the contact mailbox exists (`hello@eternalabs.tech` is a placeholder default).
- [ ] Replace the founder text in `lib/content.ts` (`founder`) with the founder's own story and name.
- [ ] Review all copy in `lib/content.ts` against the content principles in `AGENTS.md`.
- [ ] Verify the Open Graph image at `/opengraph-image` and submit `/sitemap.xml` to search engines.

## Project structure

```
app/
  layout.tsx            Fonts, global metadata, viewport
  page.tsx              Homepage composition + JSON-LD
  globals.css           Design tokens, base styles, motion
  sitemap.ts robots.ts opengraph-image.tsx icon.svg
components/
  layout/               Header (client, mobile nav), Footer, Logo
  sections/             One file per homepage section, in page order
  ui/                   Container, Section/SectionHeader, Reveal, Label, StageBadge, ButtonLink
  visuals/              Original SVG visualizations (globe, atlas, fragments, glyphs)
lib/
  content.ts            ALL editorial copy
  site.ts               Site constants and navigation
  geometry.ts           Projection, great-circle and seeded-PRNG helpers
  cn.ts                 Class-name joiner
docs/features/          Feature requirement documents
```

## Adding a mailing list

The "Follow the mission" section deliberately has no form because the site has no backend. It opens the visitor's email client with a pre-filled message. To add a real list later:

1. Choose a provider (e.g. Buttondown, Resend Audiences, Mailchimp) and a privacy-respecting approach.
2. Add a route handler in `app/api/subscribe/route.ts` that accepts **only an email address** and posts it to the provider.
3. Replace the link in `components/sections/newsletter.tsx` with a small client form that calls the route. Do not collect any health information.

## Notes on motion and accessibility

- Scroll reveals are CSS-driven (`[data-reveal]`) and only hide content when JavaScript is enabled and the user has not requested reduced motion.
- All continuous animations (rotating survey ring, twinkling nodes) are disabled under `prefers-reduced-motion`.
- Semantic landmarks, a skip link, labelled sections, and keyboard-operable mobile navigation (Escape closes it).
