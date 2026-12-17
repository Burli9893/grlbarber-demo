---
name: GRL Barber
description: Atelier Clasic & Editorial Masculin redesign system for GRL Barber Iasi.
colors:
  obsidian: "#151412"
  charcoal: "#1f1d1a"
  linen: "#f6f3ec"
  sheet: "#ffffff"
  stone: "#e2ddd2"
  ink-dark: "#161412"
  ink-muted: "#544f47"
  brass: "#b88a44"
  brass-hover: "#9c7233"
  brass-deep: "#7a561e"
  open-green: "#1b7a4a"
typography:
  display:
    fontFamily: "Fraunces Variable, Georgia, serif"
    fontSize: "3.25rem"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  sans:
    fontFamily: "Plus Jakarta Sans Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  caption:
    fontFamily: "Plus Jakarta Sans Variable, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  md: "8px"
  lg: "12px"
  xl: "16px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.obsidian}"
    rounded: "{rounded.lg}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.brass-hover}"
  card-surface:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.xl}"
    padding: "24px"
---

# Design System: GRL Barber

## Overview
**Creative North Star: "Atelier Clasic & Editorial Masculin"**
Warm obsidian walnut (`#151412`) and aged brass (`#b88a44`) paired with sunlit editorial linen paper (`#f6f3ec`) so services read like an authentic barber ledger rather than a generic template.

## Colors
High-contrast obsidian and linen polarity with antique brass reserved strictly for primary actions and featured packages.

## Typography
Self-hosted `@fontsource-variable/fraunces` for editorial serif headings and `@fontsource-variable/plus-jakarta-sans` for body, tabular prices (`tabular-nums`), and mobile controls (`1rem` inputs).

## Components
- **Ledger Menu:** Two-column dotted editorial price list with interactive category tabs and direct booking selection.
- **Gallery Lightbox & Cookies:** Keyboard-accessible lightbox modal and Romanian GDPR cookie + privacy consent suite.

## Do's and Don'ts
### Do:
- **Do** alternate deep obsidian narrative sections with warm linen functional sections for clarity.
- **Do** respect `prefers-reduced-motion: reduce` on canvas shimmer, pointer parallax, and scroll reveals.

### Don't:
- **Don't** place ALL-CAPS eyebrows above headings, gradient text, neon glows, emoji icons, or `border-l-4` accent bars.
