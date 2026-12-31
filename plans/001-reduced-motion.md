# 001 — Respect prefers-reduced-motion

- **Status**: DONE
- **Commit**: 9e08122
- **Severity**: MEDIUM
- **Category**: Accessibility
- **Estimated scope**: 5 files, ~30 lines

## Problem

No source file handles `prefers-reduced-motion`. For visitors who ask for less motion, all of this still moves:

- Framer Motion entrances (`y: 30`, `y: -20`, `scale`) from `lib/animations.ts`.
- `components/project.tsx:21`: `useTransform(scrollYProgress, [0, 1], [0.8, 1])`. A scroll-linked style, so `MotionConfig` does not cover it.
- `components/experience.tsx:21`: the timeline library slides cards 100px with the `cd-bounce-*` keyframes.
- `app/layout.tsx:23`: `<html lang="en" className="!scroll-smooth">`.

## Target

Movement is dropped and opacity fades stay (fewer and gentler, not zero).

```tsx
// context/motion-provider.tsx
"use client";

import React from "react";
import { MotionConfig } from "framer-motion";

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
```

```css
/* app/globals.css */
@media (prefers-reduced-motion: reduce) {
  .vertical-timeline--animate .vertical-timeline-element-icon.bounce-in,
  .vertical-timeline--animate .vertical-timeline-element-content.bounce-in {
    animation: timeline-fade 0.2s ease !important;
  }
}

@keyframes timeline-fade {
  from { opacity: 0; }
}
```

`!important` is needed: the library's two-column selectors are more specific.

## Repo conventions to follow

- Client providers live in `context/` as default exports and are mounted in `app/layout.tsx`. Exemplar: `context/theme-context.tsx`.

## Steps

1. Create `context/motion-provider.tsx` as shown.
2. In `app/layout.tsx`, wrap the children of `<body>`'s `ThemeContextProvider` in `<MotionProvider>`.
3. In `app/layout.tsx:23`, change `!scroll-smooth` to `motion-safe:!scroll-smooth`.
4. In `components/project.tsx`, call `const reduceMotion = useReducedMotion();` and change the scale output range to `[reduceMotion ? 1 : 0.8, 1]`. Keep the `scale` style key so the server-rendered transform gets overwritten.
5. Append the CSS above to `app/globals.css`.

## Boundaries

- Do NOT change motion for visitors without the preference.
- Hover and press movement on buttons is plan 005; the project image hover is plan 006.
- Do NOT add new dependencies.
- If a step doesn't match the code you find (drift since the commit stamp), STOP and report instead of improvising.

## Verification

- **Mechanical**: `npx tsc --noEmit` and `npx next build` both finish without errors.
- **Feel check**: run `yarn dev` and confirm:
  - In DevTools > Rendering, emulate `prefers-reduced-motion: reduce` and reload: content fades in, nothing slides or scales.
  - Nav links jump to their section instead of scrolling smoothly.
  - With the emulation off, everything moves as before.
- **Done when**: no element translates or scales under the preference, and fades still play.
