---
name: micro-interactions
description: Use when adding feedback to buttons, cards, links, navigation, and other interactive controls on Hogar Eficiente.
license: Project-specific
metadata:
  author: Hogar Eficiente
  version: "1.0"
---

# Micro-interactions

Make controls feel responsive and predictable without adding visual noise.

- Provide distinct hover, keyboard focus, active, and disabled states where applicable.
- Prefer transform, opacity, and color transitions with consistent 180–260 ms timing.
- Keep button press feedback subtle; never make controls jump enough to shift surrounding layout.
- On touch devices, do not rely on hover to communicate functionality.
- Preserve semantic HTML, accessible names, hit areas, and visible focus indicators.
- Avoid spring/bounce effects, cursor gimmicks, sound, flashing, and infinite loops.
- Honor `prefers-reduced-motion: reduce` and do not add dependencies for simple CSS feedback.
