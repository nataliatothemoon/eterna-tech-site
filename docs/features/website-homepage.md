# Feature: ETERNA Website v1 — Homepage

> Source of truth: the "ETERNA — Website v1 Build Brief". This FRED records the requirements as interpreted for implementation.

## Goal

Give ETERNA a premium, cinematic, high-technology public presence that communicates a decades-long institutional mission: preserving, structuring and connecting the world's medicinal knowledge across cultures and generations. It must establish credibility and honesty first: it is an institution with a huge horizon, not a product, and it must not overstate what exists today.

## User Story

As a **researcher, practitioner, partner or curious visitor**, I want to understand what ETERNA is, what exists today and where it is headed, so that I can decide whether to follow, trust or collaborate with it.

## Functional Requirements

1. A single statically generated homepage at `/` with these sections in order: Hero, Why this matters, Living Knowledge Atlas, Knowledge architecture, Current initiatives, Methodology, Long-term vision, Founder story, Follow the mission, Footer.
2. Sticky header with anchor navigation to each section; collapses into a keyboard-accessible menu below 1024px (Escape closes).
3. Hero shows the ETERNA wordmark, the mission statement, the principle "AI is the enabler. Knowledge is the foundation.", and two anchor CTAs.
4. The Atlas section includes an original conceptual visualization captioned as illustrative, plus an explicit "where this stands today / what does not exist yet" panel.
5. Knowledge architecture presents six layers: medicinal traditions, materia medica, formulations, diagnostics, evidence, provenance; and states that original terminology is preserved.
6. Three initiatives are shown, each with a visible stage label: Eczema, explained (research stage); Kazakh medicinal-plant knowledge (research stage); Living index of non-Western medical technologies (concept stage).
7. Methodology presents preservation, attribution, contextualization and evidence, plus the six-level evidence vocabulary (traditional use → validated intervention) distinguishing levels that do not establish clinical efficacy from evidence in humans.
8. Long-term vision presents research infrastructure, health applications, longitudinal pattern tracking, wearable integrations, and institutional partnerships, framed as directions rather than commitments.
9. Founder section contains placeholder-safe copy with no invented biography.
10. "Follow the mission" offers a mailto call to action; no form, no data collection.
11. Footer includes navigation, contact, a medical disclaimer and copyright.

## Data Requirements

None. No database, no user data, no cookies, no analytics. All copy is in `lib/content.ts`.

## User Flow

1. Visitor lands on the hero and reads the mission.
2. Scrolls (or uses nav) through the problem, the Atlas ambition, its architecture, current initiatives and methodology.
3. Reads the long-term vision and founder story.
4. Requests updates via the email call to action, or leaves via footer contact.

## Acceptance Criteria

- [x] Production build (`npm run build`) succeeds with zero type or lint errors.
- [x] Layout has no horizontal overflow at 390px, 820px and 1440px widths.
- [x] No claim of clinical proof; every initiative has a stage label; the Atlas is labelled as a long-term ambition.
- [x] Content is readable with JavaScript disabled and with reduced motion enabled.
- [x] Semantic landmarks, one `h1`, ordered headings, skip link, labelled sections.
- [x] Metadata: title, description, canonical, Open Graph/Twitter, JSON-LD, sitemap, robots, icon.
- [x] No health information is requested or collected.

## Edge Cases

- JavaScript disabled → reveal animations never hide content (`@media (scripting: enabled)`).
- `prefers-reduced-motion` → no continuous animation, no reveal transitions.
- Very narrow screens (≤360px) → hero wordmark and SVG labels scale or hide to avoid overflow.
- Mail client absent → the email address is also shown in the footer.

## Non-Functional Requirements

- Performance: static prerender, zero third-party scripts, fonts self-hosted through `next/font`, visualizations are server-rendered SVG with no client JavaScript.
- Security: security headers set in `next.config.ts`; JSON-LD serialized safely.
- UX: restrained, polished motion; WCAG AA contrast for body text; visible focus states.
