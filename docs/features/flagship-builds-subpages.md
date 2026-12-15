# Feature: Flagship builds as subpages (Lingua Map, Dala Dari)

## Goal

Present ETERNA's first two working builds under the main domain (`eternalabs.tech/lingua-map`, `eternalabs.tech/dala-dari`) instead of on separate hostnames, and surface them honestly on the homepage. Each build is its own Next.js app deployed as its own Vercel project; this site only proxies to it via rewrites.

## User Story

As a **visitor**, I want to find and open ETERNA's builds from the homepage and stay on `eternalabs.tech`, so that I can see what ETERNA is actually making and trust where it lives.

## Functional Requirements

1. `next.config.ts` rewrites `/lingua-map` and `/lingua-map/:path*` to the Lingua Map v3 deployment (default `https://lingua-map-v3.vercel.app`, override with `LINGUA_MAP_ORIGIN`). The upstream app is built with `basePath: "/lingua-map"`, so paths are forwarded unchanged.
2. `next.config.ts` rewrites `/dala-dari` and `/dala-dari/:path*` to the origin in `DALA_DARI_ORIGIN` (upstream will use `basePath: "/dala-dari"`). When the variable is unset or empty, **no Dala Dari rewrite is registered** and the site behaves as if the route does not exist. Trailing slashes on the origin are tolerated.
3. The global `Permissions-Policy` header keeps `camera=()` everywhere except `/lingua-map` and `/lingua-map/*`, which get `camera=(self)`. `microphone`, `geolocation` and `interest-cohort` stay disabled on every path.
4. A new "Flagship builds" homepage section (after Current initiatives) shows one card per build with a `StageBadge`, summary, honest limits, and a link to the subpage.
   - Lingua Map: `prototype` stage badge (a real prototype exists).
   - Dala Dari: `research` stage badge. Its link/nav entry only render when `DALA_DARI_ORIGIN` is set; otherwise the card says it is not yet public.
5. Header and footer navigation gain an entry for Lingua Map, and for Dala Dari when enabled. Both are real paths, not anchors.
6. The `StageId` union gains `prototype` with the label "Prototype" and a note that it is a working early build that is not clinically validated.
7. Lingua Map's card carries a short privacy note (see copy in `lib/content.ts`, `builds.items[0].privacy`). **Wording to be confirmed by the founder.**

## Data Requirements

None. This site stores nothing. Lingua Map, a separate app, processes a tongue photo and questionnaire answers per request and does not store them (its own privacy statement is authoritative).

## User Flow

1. Visitor reads the homepage, reaches "Flagship builds" or uses the nav.
2. Opens Lingua Map; the browser stays on `eternalabs.tech/lingua-map/...`, camera permission can be granted there.
3. Completes the assessment; the long-running report request returns through the proxy.
4. Follows the ETERNA wordmark back to the main site.

## Acceptance Criteria

- [ ] `npx tsc --noEmit`, `npm run lint`, `npm run build` pass.
- [ ] `/lingua-map` and nested paths (including `/lingua-map/_next/...` assets and `/lingua-map/api/...`) are served from the upstream.
- [ ] With `DALA_DARI_ORIGIN` unset: `/dala-dari` returns the site's 404, build succeeds, nav and card show no link.
- [ ] With `DALA_DARI_ORIGIN` set: `/dala-dari/*` proxies to it, nav and card link appear.
- [ ] `Permissions-Policy` on `/` contains `camera=()`; on `/lingua-map/assess` the effective policy allows `camera=(self)`.
- [ ] Every card carries a stage badge; no clinical-efficacy claim; no new data collection on this site.
- [ ] No horizontal overflow at ~390px and ~1440px.

## Edge Cases

- `DALA_DARI_ORIGIN` empty string, whitespace, or with a trailing slash.
- Upstream also sets its own `Permissions-Policy`; the combined response must not block the camera.
- Long-running `/lingua-map/api/analyze/diagnose` (upstream `maxDuration` 120 s) through the Vercel rewrite proxy: must be tested on the preview deployment.
- Nav space at ~1024px with the extra items (header menu collapses below 1280px).

## Non-Functional Requirements

- Security: origins are server-side env vars (not `NEXT_PUBLIC_`), never exposed to the client; no new dependencies.
- UX: existing design language; no new client components.
