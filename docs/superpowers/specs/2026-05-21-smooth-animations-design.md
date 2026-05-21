# Smooth Animations Design

**Date:** 2026-05-21  
**Status:** Approved

## Problem

Current Framer Motion animations use `y: 100` offsets — 100px of travel feels jumpy and exaggerated. Transitions also lack explicit easing curves, defaulting to Framer's built-in spring which overshoots.

## Goal

Reduce perceived jank by: cutting travel distance to 30px, applying a consistent ease-out-quint curve, and ensuring all section entries are scroll-triggered (not mount-triggered).

## Solution: Shared Variants File

Create `lib/animations.ts` as single source of truth for all Framer Motion variants.

### Variants

**`fadeInUp`** — default entry for sections, headings, text blocks, buttons  
- `initial`: `{ opacity: 0, y: 30 }`  
- `animate`: `{ opacity: 1, y: 0 }`  
- transition: `{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }` (ease-out-quint)

**`fadeInScale`** — avatar/image entry  
- `initial`: `{ opacity: 0, scale: 0.85 }`  
- `animate`: `{ opacity: 1, scale: 1 }`  
- transition: tween, `{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }`

**`springPop`** — emoji, small badge elements  
- `initial`: `{ opacity: 0, scale: 0 }`  
- `animate`: `{ opacity: 1, scale: 1 }`  
- transition: spring, `{ stiffness: 200, damping: 15, delay: 0.15 }`

**`staggerContainer`** — parent wrapper for lists of animated children  
- `animate` transition: `{ staggerChildren: 0.06, delayChildren: 0.1 }`

**`staggerItem`** — child variant used with `staggerContainer`  
- Same values as `fadeInUp` but without inline transition (inherits stagger timing from parent)

### Base transition export

```ts
export const baseTransition = {
  duration: 0.5,
  ease: [0.25, 0.46, 0.45, 0.94],
};
```

## Component Changes

| Component | Change |
|-----------|--------|
| `intro.tsx` | Avatar: `fadeInScale`. Wave emoji: `springPop`. H1 + button group: `fadeInUp` with y:30 |
| `about.tsx` | Switch `animate` → `whileInView` with `viewport={{ once: true }}`. Apply `fadeInUp` |
| `skills.tsx` | Replace inline `fadeInAnimationVariants` with `staggerContainer` + `staggerItem`. y:100→30 |
| `header.tsx` | Wrap nav `ul` in `staggerContainer` motion div. Each `li`: `staggerItem`. Keep existing spring on active indicator |
| `section-divider.tsx` | Apply `fadeInUp` |
| `contact.tsx` | Apply `fadeInUp` to section wrapper if not already present |
| `project.tsx` | No change — scroll-based scale/opacity transform is already smooth |
| `experience.tsx` | No change — `react-vertical-timeline-component` manages its own animation |

## Out of Scope

- Hover/interactive micro-animations (button scale on hover is already fine via Tailwind `transition`)
- Page transition animations
- wow.js removal (already unused in components — can be cleaned up separately)
