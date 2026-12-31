# 005 — Give buttons real press and focus feedback

- **Status**: TODO
- **Commit**: 9e08122
- **Severity**: MEDIUM
- **Category**: Physicality & origin
- **Estimated scope**: 4 files, ~8 class lists

## Problem

Pressing a button leaves it larger than at rest, so it never feels pushed. `focus:scale-*` also keeps a clicked button enlarged, and three buttons use `outline-none` with no focus ring:

```tsx
// components/intro.tsx:75 — current (:86, :95, :103 are alike)
"... outline-none focus:scale-110 hover:scale-110 hover:bg-gray-950 active:scale-105 transition"
// components/submit-btn.tsx:11 — current
"... outline-none transition-all focus:scale-110 hover:scale-110 ... active:scale-105 ... disabled:scale-100 ..."
// components/theme-switch.tsx:12 — current
"... hover:scale-[1.15] active:scale-105 transition-all ..."
```

## Target

- Press: `motion-safe:active:scale-[0.97]`, 160ms, `cubic-bezier(0.23, 1, 0.32, 1)`.
- Reduced motion: no scaling, `motion-reduce:active:opacity-80` instead.
- Focus: no scale. On the three `outline-none` buttons add `focus-visible:ring-2 focus-visible:ring-offset-2`.
- Hover scale values stay as they are (approved in the design spec).

```js
// tailwind.config.js, theme.extend
transitionTimingFunction: {
  "out-quint": "cubic-bezier(0.23, 1, 0.32, 1)",
},
```

## Repo conventions to follow

- Interaction styles are Tailwind classes on the element. The curve matches `baseTransition.ease` in `lib/animations.ts` after plan 002.

## Steps

1. Add the `out-quint` timing function to `tailwind.config.js`.
2. On all six controls (four in `components/intro.tsx`, plus `submit-btn.tsx` and `theme-switch.tsx`): drop `focus:scale-*`, prefix the hover scale with `motion-safe:`, replace `active:scale-105` with `motion-safe:active:scale-[0.97] motion-reduce:active:opacity-80`, and add `duration-[160ms] ease-out-quint`. Both scale classes need `motion-safe:`, otherwise the hover rule sorts after the press rule and wins.
3. On the submit button use `motion-safe:enabled:hover:` and `motion-safe:enabled:active:` and drop `disabled:scale-100`.
4. Add the focus ring to Contact, Download CV and Submit: `focus-visible:ring-gray-900 dark:focus-visible:ring-white dark:focus-visible:ring-offset-gray-900`.

## Boundaries

- Do NOT change hover scale values, colors or layout.
- Do NOT add new dependencies.
- If a step doesn't match the code you find (drift since the commit stamp), STOP and report instead of improvising.

## Verification

- **Mechanical**: `npx tsc --noEmit` and `npx next build` both finish without errors.
- **Feel check**: run `yarn dev` and confirm:
  - Hold the mouse down: the button goes below its resting size, then springs back to hover size on release.
  - Click a button and move away: it returns to normal size.
  - Tab through the page: every button shows a focus indicator.
- **Done when**: computed scale is 0.97 while pressed and 1 when focused without hover.
