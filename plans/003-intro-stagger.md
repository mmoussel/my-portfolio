# 003 — Make the intro stagger actually run

- **Status**: TODO
- **Commit**: 9e08122
- **Severity**: MEDIUM
- **Category**: Cohesion & tokens
- **Estimated scope**: 2 files, ~20 lines

## Problem

The heading and buttons are meant to follow the avatar, but their delays never run:

```tsx
// components/intro.tsx:55 — current (buttons at :68 are the same with delay 0.3)
variants={fadeInUp}
initial="initial"
animate="animate"
transition={{ ...baseTransition, delay: 0.2 }}
```

`fadeInUp.animate` has its own `transition`, and in Framer Motion a variant's transition replaces the `transition` prop. Everything enters at once.

## Target

One parent orchestrates the entrance, 80ms apart:

```ts
// lib/animations.ts
export const introContainer: Variants = {
  initial: {},
  animate: { transition: { staggerChildren: 0.08 } },
};
```

Resulting starts: avatar 0ms, wave 150ms (its own delay), heading 160ms, buttons 240ms.

## Repo conventions to follow

- Containers are variants in `lib/animations.ts`; children only set `variants`. Exemplar: `components/skills.tsx:20-35`.

## Steps

1. Add `introContainer` to `lib/animations.ts`.
2. In `components/intro.tsx`, change `<section>` to `<motion.section>` with `variants={introContainer} initial="initial" animate="animate"`.
3. Remove `initial`, `animate` and `transition` from the avatar, wave, heading and button wrappers. Keep their `variants`.
4. Remove the unused `baseTransition` import.

## Boundaries

- Do NOT change `springPop`; the design spec approved its values.
- Do NOT block clicks during the entrance.
- Do NOT add new dependencies.
- If a step doesn't match the code you find (drift since the commit stamp), STOP and report instead of improvising.

## Verification

- **Mechanical**: `npx tsc --noEmit` and `npx next build` both finish without errors.
- **Feel check**: run `yarn dev` and confirm:
  - Reload: avatar, then heading, then buttons, as one overlapping motion.
  - The buttons are clickable while they enter.
- **Done when**: the heading visibly starts before the buttons at 10% playback.
