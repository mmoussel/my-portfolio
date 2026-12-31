# 007 — Remove animate.css and wow.js

- **Status**: TODO
- **Commit**: 9e08122
- **Severity**: LOW
- **Category**: Performance
- **Estimated scope**: 4 files

## Problem

Neither library is used: no element has a `wow` or `animated` class. They still cost a render-blocking 53KB (uncompressed) stylesheet from a third-party CDN, plus wow.js in the client bundle.

```tsx
// app/layout.tsx:44 — current
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/animate.css@3.5.2/animate.min.css" />
// context/theme-context.tsx:5 — current
//@ts-ignore
import WOW from "wow.js";
// context/theme-context.tsx:39 — current
new WOW().init();
```

## Target

Both are gone from the source, `package.json` and `yarn.lock`.

## Repo conventions to follow

- The design spec already lists wow.js removal as a separate cleanup. The repo uses Yarn 1.

## Steps

1. Delete the stylesheet `<link>` from `app/layout.tsx`.
2. Delete the import, its `@ts-ignore` and the `init()` call from `context/theme-context.tsx`.
3. Run `yarn remove wow.js`.

## Boundaries

- Do NOT change the theme logic in the same `useEffect`.
- `yarn.lock` should lose only the wow.js entry.
- Do NOT add new dependencies.
- If a step doesn't match the code you find (drift since the commit stamp), STOP and report instead of improvising.

## Verification

- **Mechanical**: `npx tsc --noEmit` and `npx next build` both finish without errors.
- **Feel check**: run `yarn dev` and confirm:
  - The page looks and moves the same.
  - The Network panel shows no request to `cdn.jsdelivr.net`.
- **Done when**: `grep -rniE 'wow|animate\.css' app components context package.json yarn.lock` returns nothing.
