# Feature: Mission / Problems split

## Feature Name
Homepage Mission band split from Problems

## Goal
The Mission band still reads as over-textified and does not land one clear point. Split the mission statement from the problem statements so Mission is punchy in three seconds, and Problems shows how that mission plays out in the real world.

## User Story
As a first-time visitor, I want a short Mission I can grasp immediately, then a separate Problems band that grounds why the mission matters, so I leave with one idea and three concrete stakes without reading an essay.

## Functional Requirements
1. Homepage order: Hero → Tools → Mission → Problems → Atlas teaser → Founder → Follow.
2. Mission: very few words; one idea; keep “AI is the enabler. Knowledge is the foundation.” and Read the method.
3. Problems: separate section directly under Mission; three items grounded in Natalia’s writing or existing site facts; one concrete line each; no Founder-story duplication.
4. No invented facts, numbers, medical promises, or em dashes.
5. Nav includes Problems (or equivalent) so scroll order stays discoverable.
6. Design system and dark aesthetic unchanged.

## User Flow
1. Land on hero, then Tools.
2. Read Mission (one idea).
3. Scroll to Problems (three real-world stakes).
4. Continue to Atlas, Founder, Follow.

## Acceptance Criteria
- [ ] Two distinct sections with ids `#mission` and `#problems`.
- [ ] Mission has no problem list; Problems has no mission essay.
- [ ] `npx tsc --noEmit && npm run lint && npm run build` pass.
- [ ] No horizontal overflow at ~390px and ~1440px.
- [ ] Screenshots of both sections at 1440 and 390 under the agent media store.

## Edge Cases
- Reduced motion: Reveal still fine; no new animation dependency.
- Method CTA remains reachable from Mission.

## Non-Functional
- Copy in `lib/content.ts`; server components; existing tokens only.

## Status
Implementing from Natalia’s feedback and `internal/natalia-why-best-placed.md`.
