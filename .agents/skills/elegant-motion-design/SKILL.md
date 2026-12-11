---
name: elegant-motion-design
description: Use when adding or reviewing subtle, elegant animations and micro-interactions in this website. Prioritize clarity, performance, consistency, and reduced-motion accessibility.
license: Project-specific
metadata:
  author: Hogar Eficiente
  version: "1.0"
---

# Elegant motion design

Create a calm, modern editorial experience. Motion should clarify hierarchy or acknowledge interaction, never compete with the content.

## Visual direction
- Prefer restrained movement: 2–6 px lift, gentle opacity changes, subtle image scale (no more than 1.025), and soft color transitions.
- Use one consistent easing curve such as `cubic-bezier(0.2, 0.7, 0.2, 1)`.
- Typical interaction duration: 180–280 ms. Avoid long, looping, bouncing, flashing, or parallax effects.
- Keep the existing forest-green, warm-neutral palette and typography. Do not introduce a new visual language or decorative clutter.

## Implementation
- Prefer CSS transitions and transforms; do not add animation dependencies for simple effects.
- Animate only transform and opacity where possible. Avoid animating layout-affecting properties, large shadows, or expensive filters.
- Provide clear hover and keyboard-focus states. Hover effects must have equivalent focus-visible treatment where appropriate.
- Use semantic elements and preserve existing hit areas, reading order, and responsive layout.
- Avoid entrance animations on long article text and avoid hiding content until JavaScript runs.
- Do not use motion to communicate information that is otherwise unavailable.

## Reduced motion
- Respect `prefers-reduced-motion: reduce`. Disable nonessential movement and keep state changes understandable.
- Never override the site's existing reduced-motion safeguards.

## Review checklist
1. Does the effect improve feedback or hierarchy?
2. Is it subtle and consistent with the site's editorial style?
3. Does it work on touch devices, keyboard, and narrow screens?
4. Is content fully visible without animation support?
5. Does reduced-motion preference remove nonessential movement?
6. Are only compositor-friendly properties animated?
