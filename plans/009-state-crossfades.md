# 009 — Crossfade the theme icon and submit state

- **Status**: DONE
- **Commit**: 9e08122
- **Severity**: LOW
- **Category**: Missed opportunities
- **Estimated scope**: 2 files, ~30 lines

## Problem

Two state changes teleport:

```tsx
// components/theme-switch.tsx:15 — current
{theme === "light" ? <BsSun /> : <BsMoon />}
// components/submit-btn.tsx:14 — current
{pending ? <div className="... animate-spin ..."></div> : <>Submit <FaPaperPlane /></>}
```

## Target

Both states stay mounted in the same spot and crossfade with CSS transitions, which can be interrupted:

- `transition duration-200 ease-out-quint`
- Hidden state: `opacity-0 motion-safe:scale-95`. Visible state: `opacity-100`.
- The spinner only gets `animate-spin` while pending.

## Repo conventions to follow

- Conditional classes use `clsx`. Exemplar: `components/header.tsx:38`. The `out-quint` curve comes from plan 005.

## Steps

1. In `components/theme-switch.tsx`, render both icons with `absolute` and toggle the classes above from `theme`.
2. In `components/submit-btn.tsx`, make the button `relative`, keep the label in flow, and place the spinner in an absolutely centered wrapper. The wrapper carries the crossfade, because `animate-spin` owns the spinner's transform.

## Boundaries

- Do NOT change button sizes, the submit logic or the theme logic.
- Do NOT add new dependencies.
- If a step doesn't match the code you find (drift since the commit stamp), STOP and report instead of improvising.

## Verification

- **Mechanical**: `npx tsc --noEmit` and `npx next build` both finish without errors.
- **Feel check**: run `yarn dev` and confirm:
  - Click the theme switch quickly several times: icons never jump or restart.
  - Submit the form: the label fades to a centered spinner and back, and the button keeps its size.
  - At 10% playback the overlap of the two states looks clean. If it double-exposes, a 2px blur during the fade can mask it.
- **Done when**: neither state change is instant and neither shifts layout.
