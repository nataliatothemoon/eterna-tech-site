# Feature: Homepage IA v2 (H3 hero)

## Feature Name
Homepage information architecture v2 with H3 full-bleed manifesto hero

## Goal
Make the homepage intuitive and punchy toward mission: proof (Tools) early, depth on subpages, nav matching scroll order, cinematic founder media.

## User Story
As a first-time visitor, I want a short scroll that shows brand, live tools, why ETERNA exists, the Atlas ambition, and who is building it, so I leave with a clear picture without reading essays on the front door.

## Functional Requirements
1. Homepage section order: Hero → Tools → Mission → Atlas teaser → Founder teaser → Follow.
2. Hero option H3: full-bleed globe, brand-dominant ETERNA, one manifesto display line, short support, **primary CTA → Tools**, secondary → story; no meta strip. Tools must sit immediately under the hero (not buried under manifesto or founder).
3. Nav order matches scroll: Tools · Mission · Atlas · Founder · Method (Method → `/method`).
4. Depth routes: `/tools`, `/atlas`, `/method`, `/founder`.
5. Cut from home scroll: Exists strip, Architecture, Initiatives essays, Methodology, Vision (esp. III–IV).
6. Preserve `/lingua-map` and `/dala-dari` rewrites.
7. Founder photo at `public/media/founder/natalia-founder.jpg` with cinematic treatment on teaser and `/founder`.
8. Stage badges and Atlas honesty retained.

## User Flow
1. Land on hero (H3).
2. Scroll or nav to Tools; open a live tool or `/tools`.
3. Read Mission (≤3 fractures).
4. Atlas teaser → `/atlas` for architecture/status depth.
5. Founder teaser → `/founder` for full story + portrait.
6. Follow for updates / social.

## Acceptance Criteria
- [ ] Home has ≤6 bands in the order above; nav labels match.
- [ ] H3 hero ships without the 4-cell meta strip.
- [ ] Subpages render full depth content; home teasers link to them.
- [ ] Founder photo appears on home teaser and `/founder`.
- [ ] `npx tsc --noEmit && npm run lint && npm run build` pass.
- [ ] No horizontal overflow at ~390px and ~1440px.

## Edge Cases
- Dala Dari hidden when origin off — Tools still shows Lingua Map.
- Contact email unset — Follow uses social / pending note.
- Reduced motion — keep static globe / no scroll hijack.

## Non-Functional
- Copy in `lib/content.ts`; server components by default.
- Stay on design tokens; Creator Camp = media taste only.

## Status
Approved by Natalia (H3 + recommended IA). Implementing on `cursor/homepage-ia-h3-088f`.
