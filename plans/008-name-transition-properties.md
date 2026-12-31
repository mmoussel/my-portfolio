# 008 — Replace transition-all with named properties

- **Status**: TODO
- **Commit**: 9e08122
- **Severity**: LOW
- **Category**: Performance
- **Estimated scope**: 3 files, 5 class lists

## Problem

`transition-all` animates any property that changes, including layout ones:

- `components/submit-btn.tsx:11` and `:19`
- `components/contact.tsx:49` and `:57`
- `components/theme-switch.tsx:12`

## Target

- Buttons: `transition` (Tailwind's named list of colors, opacity, shadow and transform).
- Paper plane icon: `transition-transform`.
- Form fields: `transition-colors` (only the background changes).

## Repo conventions to follow

- `components/intro.tsx:75` already uses `transition` on buttons.

## Steps

1. Replace each `transition-all` as listed.

## Boundaries

- Do NOT change durations here; plan 005 covers buttons.
- Do NOT add new dependencies.
- If a step doesn't match the code you find (drift since the commit stamp), STOP and report instead of improvising.

## Verification

- **Mechanical**: `npx tsc --noEmit` and `npx next build` both finish without errors.
- **Feel check**: run `yarn dev` and confirm:
  - Hover the submit button: scale, color and icon still move together.
  - Focus a form field in dark mode: the background still fades.
- **Done when**: `grep -rn 'transition-all' components` returns nothing.
