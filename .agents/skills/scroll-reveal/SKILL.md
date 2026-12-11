---
name: scroll-reveal
description: Use when adding tasteful scroll-triggered entrance effects to Hogar Eficiente pages.
license: Project-specific
metadata:
  author: Hogar Eficiente
  version: "1.0"
---

# Scroll reveal

Use progressive enhancement for section entrances. The page must remain fully readable when animation is unsupported, disabled, or interrupted.

- Prefer native CSS scroll-driven animations with `animation-timeline: view()` when supported.
- Keep movement small: 12–20 px vertical travel and a gentle opacity transition.
- Trigger once as content enters the viewport; never create continuous scroll-linked motion that distracts from reading.
- Never hide content by default or require JavaScript for visibility.
- Do not animate long paragraphs, every list item, or large page regions independently.
- Respect `prefers-reduced-motion`; remove nonessential movement.
- Test narrow screens and ensure the effect does not cause layout shifts.
