# 004 — Shorten the skills stagger

- **Status**: TODO
- **Commit**: 9e08122
- **Severity**: MEDIUM
- **Category**: Easing & duration
- **Estimated scope**: 2 files, ~8 lines

## Problem

`components/skills.tsx:22` uses `staggerContainer` for 36 skills:

```ts
// lib/animations.ts:36 — current
animate: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
```

0.1 + 35 x 0.06 + 0.5 = 2.7s until the last skill settles. Visitors wait for text they came to read. The same container is right for the 7 nav links.

## Target

```ts
// lib/animations.ts
export const denseStaggerContainer: Variants = {
  initial: {},
  animate: { transition: { staggerChildren: 0.03 } },
};
```

35 x 0.03 + 0.5 = 1.55s in total.

## Repo conventions to follow

- Stagger containers are variants in `lib/animations.ts`, next to `staggerContainer`.

## Steps

1. Add `denseStaggerContainer` to `lib/animations.ts`.
2. In `components/skills.tsx`, use it instead of `staggerContainer`. Update the import.

## Boundaries

- Do NOT change `staggerContainer`; the header uses it.
- Do NOT change `staggerItem`.
- Do NOT add new dependencies.
- If a step doesn't match the code you find (drift since the commit stamp), STOP and report instead of improvising.

## Verification

- **Mechanical**: `npx tsc --noEmit` and `npx next build` both finish without errors.
- **Feel check**: run `yarn dev` and confirm:
  - Scroll to Skills: a quick ripple, not a queue.
  - The last skill settles in about 1.5s.
- **Done when**: the whole list is settled within 1.6s of entering the viewport.
