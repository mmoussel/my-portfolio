# 002 — Use the intended ease-out-quint curve

- **Status**: TODO
- **Commit**: 9e08122
- **Severity**: MEDIUM
- **Category**: Easing & duration
- **Estimated scope**: 2 files, 3 lines

## Problem

`docs/superpowers/specs/2026-05-21-smooth-animations-design.md` asks for ease-out-quint, but the values shipped are ease-out-**quad**, a much weaker curve, so entrances feel soft. The header also repeats the curve by hand:

```ts
// lib/animations.ts:3 — current
export const baseTransition = {
  duration: 0.5,
  ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
};
// components/header.tsx:21 — current
transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
```

## Target

```ts
// lib/animations.ts
ease: [0.23, 1, 0.32, 1] as [number, number, number, number],
// components/header.tsx
transition={baseTransition}
```

## Repo conventions to follow

- `lib/animations.ts` is the single source of truth for Framer Motion values. `components/intro.tsx:12` already imports `baseTransition`.

## Steps

1. Change `ease` in `baseTransition` to `[0.23, 1, 0.32, 1]`.
2. In `components/header.tsx`, import `baseTransition` from `@/lib/animations` and pass it as `transition`.

## Boundaries

- Keep the 0.5s duration.
- Do NOT touch the `activeSection` spring in the header.
- Do NOT remove `x: "-50%"` from the header motion props; it centers the bar.
- Do NOT add new dependencies.
- If a step doesn't match the code you find (drift since the commit stamp), STOP and report instead of improvising.

## Verification

- **Mechanical**: `npx tsc --noEmit` and `npx next build` both finish without errors.
- **Feel check**: run `yarn dev` and confirm:
  - Entrances start fast and settle gently.
  - The header bar stays centered while it drops in.
  - At 10% playback (Animations panel) nothing stops abruptly.
- **Done when**: `grep -rn '0.46' components lib` returns nothing.
