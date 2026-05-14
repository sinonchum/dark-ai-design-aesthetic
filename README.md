# Dark AI Design Aesthetic

A reusable design language for dark-themed AI applications. Extracted from production use — sharp corners, minimal chrome, data-driven typography, institutional restraint.

---

## Philosophy

**Less decoration, more information.** Every pixel serves a purpose. No gradients, no rounded cards, no playful bounces. The interface recedes so the data stands out.

```
Dark backgrounds     →  content is the light
Single accent color  →  hierarchy through restraint
Sharp corners        →  institutional precision
Thin borders         →  planes not boxes
Monospace data       →  numbers are sacred
```

---

## Quick Start

Copy `tokens/colors.css` and `tokens/typography.css` into any Tailwind project. See `patterns/` for component recipes.

---

## Structure

```
tokens/
  colors.css          — CSS custom properties, full color system
  typography.css      — Font stacks, type scale, tracking patterns
  spacing.css         — Gap, padding, height scale
  effects.css         — Borders, shadows, radius, animations

patterns/
  buttons.tsx         — Button variants with Tailwind classes
  cards.tsx           — Card layouts, sections, dividers
  inputs.tsx          — Form inputs, selects, textareas
  headers.tsx         — Navigation bar, section headers
  modals.tsx          — Modal, drawer, overlay patterns
  empty-states.tsx    — Placeholder content patterns
  loading.tsx         — Spinners, skeleton, streaming indicators
  typography.tsx      — Text hierarchy examples

examples/
  full-page.tsx       — Complete page layout example
  dashboard-card.tsx  — Data card with chart + stats
```
