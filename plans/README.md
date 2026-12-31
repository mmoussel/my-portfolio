# Motion plans

From the motion audit of commit `9e08122`.

| # | Plan | Severity | Status |
| --- | --- | --- | --- |
| 001 | [Respect prefers-reduced-motion](001-reduced-motion.md) | MEDIUM | TODO |
| 002 | [Use the intended ease-out-quint curve](002-strong-ease-out.md) | MEDIUM | TODO |
| 003 | [Make the intro stagger actually run](003-intro-stagger.md) | MEDIUM | TODO |
| 004 | [Shorten the skills stagger](004-skills-stagger.md) | MEDIUM | TODO |
| 005 | [Give buttons real press and focus feedback](005-press-feedback.md) | MEDIUM | TODO |
| 006 | [Apply hover styles only on devices that hover](006-gate-hover.md) | MEDIUM | TODO |
| 007 | [Remove animate.css and wow.js](007-remove-dead-libraries.md) | LOW | TODO |
| 008 | [Replace transition-all with named properties](008-name-transition-properties.md) | LOW | TODO |
| 009 | [Crossfade the theme icon and submit state](009-state-crossfades.md) | LOW | TODO |

## Order

Run them in number order.

- 005 uses the same curve as 002.
- 009 needs the `out-quint` timing function from 005.
- 005, 008 and 009 edit the same button class lists.

## Left alone

Approved in `docs/superpowers/specs/2026-05-21-smooth-animations-design.md`: the wave's `scale: 0` start, the timeline's bounce, the project scroll effect, and the hover scale values.
