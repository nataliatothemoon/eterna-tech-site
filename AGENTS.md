# AGENTS.md — guidance for AI agents extending the ETERNA site

## What ETERNA is

A long-term knowledge institution for the world's medicinal knowledge. It is **not** a wellness brand, supplement company or single-product AI startup. "AI is the enabler. Knowledge is the foundation."

## Content principles (non-negotiable)

1. **Never** state or imply that a traditional remedy is clinically proven without appropriate evidence.
2. Keep these distinct and labelled: traditional use, historical documentation, research hypotheses, laboratory findings, clinical evidence, validated interventions. The canonical ladder is in `lib/content.ts` (`methodology.ladder`).
3. Respect each tradition's own terms. Do not flatten systems into one diagnostic framework.
4. The Living Knowledge Atlas is a **long-term ambition**. Never describe a populated or functional knowledge graph as existing. Visualizations of it must be captioned as conceptual.
5. Every initiative must carry a `StageBadge` (`research` or `concept`; add `prototype` only when a real prototype exists).
6. Do not add fake functionality (fake forms, fake counters, fake search). Do not collect health information.
7. Do not invent facts (dates, people, partners, statistics, quotes). Placeholders must be clearly flagged with `TODO(...)`.

## Design system

- Palette (tokens in `app/globals.css`): `ink-*` (near-black), `forest-*`/`sage-*` (muted green), `ivory-*` (warm text), `brass-400` (reserved for stage/status markers only).
- Type: `font-serif` (Newsreader) for headlines via the `text-display` utility; `font-sans` (Geist) for body; `font-mono` (Geist Mono) for labels via `text-label` / `<Label>`.
- Fine hairline borders (`hairline` utility), generous spacing, restrained motion. Avoid glows, heavy gradients, stock photography and generic SaaS patterns.
- Visualizations are original, deterministic SVG generated on the server (seeded PRNG in `lib/geometry.ts`). Keep them dependency-free and zero-JS.

## Conventions

- Copy lives in `lib/content.ts`; layout lives in `components/`. Change copy there, not inline.
- One file per homepage section in `components/sections/`, composed in `app/page.tsx`.
- Server components by default. Only `components/layout/header.tsx` and `components/ui/reveal.tsx` are client components; keep it that way unless interactivity requires more.
- Wrap section content in `Section` / `SectionHeader`; animate with `Reveal`.
- Decorative SVG gets `aria-hidden`; informative SVG gets `role="img"` and a descriptive `aria-label`.
- Use `cn()` from `lib/cn.ts` for conditional classes. Do not add a dependency unless there is no reasonable alternative.

## Before finishing any change

```bash
npx tsc --noEmit && npm run lint && npm run build
```

Then check mobile (~390px) and desktop (~1440px) layouts and confirm there is no horizontal overflow.

## Process

New features require a Feature Requirement Document in `docs/features/` (kebab-case filename) before implementation.
