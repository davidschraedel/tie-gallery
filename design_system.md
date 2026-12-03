---
name: "Tie 2.0 — Natural Sage"
description: "A calm, nature-focused minimal studio design system for Tie 2.0, pairing mostly pure white studio space with soft sage green, warm oat beige, and organic editorial typography."
---

## Overview

Tie 2.0 (Natural Edition) reimagines the necktie gallery through an organic, nature-focused wardrobe lens. Instead of formal black-tie contrast, the interface uses mostly white studio space accented by soft calming sage green and warm linen beige.

- **Design Style:** Minimalism — expansive white negative space, soft botanical accents, warm beige undertones, and effortless editorial typography.
- **Audience & Emotional Response:** Readers drawn to natural fabrics (linen, raw silk, brushed cotton) and calm, unhurried presentation.

## Colors

The palette stays mostly pure white (`#FFFFFF`) so studio portraits breathe, anchored by calming sage green (`#334B37`) for primary type and the diamond menu mark, and warm oat beige (`#F2E0CA` / `#6A5C4C`) for subtle natural warmth.

- **Primary:** Calming sage green (`#334B37`) for the wordmark, headings, and signature diamond navigation icon.
- **Secondary:** Warm linen beige (`#6A5C4C` and `#F2E0CA`) for quiet secondary accents and subtle hover states.
- **Surface:** Pure studio white (`#FFFFFF`) paired with warm alabaster (`#F5F3F0`) and misty sage (`#DFE4DC`) containers.

```yaml
colors:
  light:
    primary: "#334B37"
    on-primary: "#FFFFFF"
    primary-container: "#4A634E"
    on-primary-container: "#C2DEC3"
    secondary: "#6A5C4C"
    on-secondary: "#FFFFFF"
    secondary-container: "#F2E0CA"
    on-secondary-container: "#706251"
    tertiary: "#5E3C43"
    on-tertiary: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    background: "#FFFFFF"
    on-background: "#1B1C1A"
    surface: "#FFFFFF"
    surface-dim: "#DBDAD7"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F5F3F0"
    surface-container: "#EFEEEB"
    surface-container-high: "#EAE8E5"
    surface-container-highest: "#E4E2DF"
    on-surface: "#1B1C1A"
    surface-variant: "#DFE4DC"
    on-surface-variant: "#434842"
    outline: "#737972"
    outline-variant: "#C3C8C0"
  dark:
    primary: "#B2CEB4"
    on-primary: "#1E3523"
    primary-container: "#4A634E"
    on-primary-container: "#C2DEC3"
    secondary: "#D6C4AF"
    on-secondary: "#392F20"
    secondary-container: "#514535"
    on-secondary-container: "#C4B29F"
    tertiary: "#EABAC2"
    on-tertiary: "#46272E"
    error: "#FFB4AB"
    on-error: "#690005"
    background: "#131412"
    on-background: "#E4E2DF"
    surface: "#131412"
    surface-dim: "#131412"
    surface-bright: "#393938"
    surface-container-lowest: "#0E0E0D"
    surface-container-low: "#1B1C1A"
    surface-container: "#1F201E"
    surface-container-high: "#2A2A28"
    surface-container-highest: "#343533"
    on-surface: "#E4E2DF"
    surface-variant: "#434842"
    on-surface-variant: "#C3C8C0"
    outline: "#8D928B"
    outline-variant: "#434842"
```

## Typography

A gentle editorial pairing: **Playfair** brings quiet warmth to the "Tie 2.0" wordmark and page headings, while **Alata** keeps navigation items, editorial copy, and footer text clean and open. **Spline Sans Mono** is used for the email link.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 54px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Playfair"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Playfair"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  title-md:
    fontFamily: "Alata"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Alata"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Alata"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Alata"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Alata"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.5px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
```

## Layout & Spacing

An **edge-to-edge minimal canvas** anchored by a slim top navbar, a generous centered focal stage, and a quiet single-line footer on an 8px spacing grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 40px
```

## Elevation & Depth

Flat, airy white studio surfaces with two subtle focal accents:
- **Diamond Menu Trigger:** A sage-green geometric diamond SVG with a soft ambient shadow (`0 3px 6px rgba(51, 75, 55, 0.16)`).
- **Floating Vertical Nav Menu:** A crisp white surface (`surface-container-lowest`) with a soft `outline-variant` border and gentle shadow (`0 12px 32px rgba(51, 75, 55, 0.08)`).

## Shapes

Clean architectural corners (`0px` to `4px`) for gallery frames and floating menus, with circular (`9999px`) hit targets for subtle pan controls.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Smooth, unhurried transitions. The top-right diamond rotates smoothly on click to reveal the floating vertical menu, and rotates back in the opposite direction when closed.

```yaml
motion:
  diamond-toggle:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  menu-reveal:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  gallery-pan:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.25, 1, 0.5, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Calm, grounded, tactile.
- **Capitalisation:** Title Case for navigation items (`Gallery`, `Design Idea`, `Reach Out`) and `"Tie 2.0"`; sentence case for editorial copy.
- **Footer:** Always `© 2026 David Schraedel`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Carousel** → `@components/carousel.html` — `carousel-default`
- **Dropdown Menu** → `@components/dropdown-menu.html` — `dropdown-menu-standard`, `dropdown-menu-with-icon`, `dropdown-menu-with-submenu`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
