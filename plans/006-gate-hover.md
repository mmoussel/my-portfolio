# 006 — Apply hover styles only on devices that hover

- **Status**: DONE
- **Commit**: 9e08122
- **Severity**: MEDIUM
- **Category**: Accessibility
- **Estimated scope**: 2 files, ~10 lines

## Problem

On touch screens a tap triggers `:hover`, so buttons and project cards stay in their hover state after a tap. No hover style in the repo is gated. The project image also moves on hover for visitors who prefer reduced motion:

```tsx
// components/project.tsx:56 — current
transition group-hover:scale-[1.04] group-hover:-translate-x-3 ...
```

## Target

```js
// tailwind.config.js, top level
future: {
  hoverOnlyWhenSupported: true,
},
```

Tailwind 3.3.2 then wraps every `hover:` and `group-hover:` in `@media (hover: hover) and (pointer: fine)`.

## Repo conventions to follow

- Global Tailwind behavior is set in `tailwind.config.js`.

## Steps

1. Add the `future` block to `tailwind.config.js`.
2. In `components/project.tsx`, prefix each `group-hover:` transform on the image with `motion-safe:`, for example `motion-safe:group-even:group-hover:rotate-2`.

## Boundaries

- Do NOT change the distances, scale or rotation.
- Do NOT add new dependencies.
- If a step doesn't match the code you find (drift since the commit stamp), STOP and report instead of improvising.

## Verification

- **Mechanical**: `npx tsc --noEmit` and `npx next build` both finish without errors.
- **Feel check**: run `yarn dev` and confirm:
  - Emulate a phone in DevTools and tap a button: no enlarged state remains.
  - With a mouse, hover effects work as before.
  - Even-numbered cards still tilt the opposite way.
- **Done when**: compiled CSS has no `:hover` rule from Tailwind outside the media query.
