---
name: "FitZone Warm Performance Design System"
description: "A warm, welcoming, high-craft light-mode design system for FitZone, pairing cream and beige surfaces with chocolate brown typography and energetic burnt orange calls to action."
---

## Overview

FitZone is a modern, full-stack gym membership and management platform built around the tagline *"Transform Your Body. Transform Your Life."* The design system rejects cold, dark, generic gym clichés in favor of a **warm, sunlit, architectural editorial** aesthetic.

- **Brand Personality:** Energetic yet grounded, approachable yet disciplined, and distinctly premium.
- **Target Audience:** Everyday fitness members seeking an inviting studio-grade gym experience, alongside gym administrators managing plans, subscriptions, and revenue.
- **Design Style:** **Corporate / Modern** blended with **Warm Editorial Minimalism** — generous Warm Cream breathing room, crisp Soft Ivory cards, subtle warm-tinted elevation, and bold geometric display typography.
- **Strict Polarity Rule:** Strictly light mode. Never use black backgrounds, dark-mode surfaces, or navy blue anywhere in the interface.

## Colors

The FitZone palette is anchored in warm, organic earth tones that evoke sunlit wood, natural stone, and terracotta, energized by Burnt Orange for primary actions.

- **Surfaces:** `warm-cream` (`#F8F1E8`) serves as the primary page canvas, `light-beige` (`#EBD9C5`) grounds alternating sections and subtle containers, and `soft-ivory` (`#FFFCF7`) elevates cards and modals.
- **Typography & Ink:** `chocolate-brown` (`#563323`) carries all main headings and primary UI ink; `muted-brown` (`#785B49`) carries body copy, labels, and secondary metadata.
- **Brand Accents:** `burnt-orange` (`#D9682F`) is reserved for primary CTA buttons and active focal points; `terracotta` (`#B95B38`) highlights featured tiers, active badges, and key metrics.
- **Status:** `success` (`#20A477`) and `error` (`#D9534F`) communicate payment, subscription, and validation states only — never used decoratively.

```yaml
colors:
  warm-cream: "#F8F1E8"
  light-beige: "#EBD9C5"
  soft-ivory: "#FFFCF7"
  warm-border: "#E5D5C5"
  burnt-orange: "#D9682F"
  burnt-orange-hover: "#C2571F"
  burnt-orange-tint: "#FFEDE7"
  terracotta: "#B95B38"
  terracotta-tint: "#FFEDE8"
  chocolate-brown: "#563323"
  chocolate-deep: "#301406"
  muted-brown: "#785B49"
  surface-warm-tint: "#F7F0E7"
  white: "#FFFFFF"
  success: "#20A477"
  success-tint: "#BDFFDD"
  success-ink: "#003826"
  error: "#D9534F"
  error-tint: "#FFEDEB"
  error-ink: "#68000B"
```

## Typography

FitZone pairs **Wix Madefor Display** for bold, athletic, geometric headlines with **Instrument Sans** for crisp, highly legible body copy and UI controls, and **Red Hat Mono** for transaction IDs, Razorpay references, and tabular metrics.

Every display and headline level above `32px` includes a `-mobile` counterpart for responsive viewports (`320px–767px`).

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 56px
    fontWeight: 800
    lineHeight: 62px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.6px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 38px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -0.6px
  headline-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.3px
  title-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

FitZone uses a **12-column Fixed-Max-Width Grid** (`max-w-[1240px]` centered) on desktop (`1024px+`), collapsing to a 2-column tablet grid (`768px–1023px`) and a single-column **Fluid Grid** on mobile (`320px–767px`) with `16px` (`gutter-md`) to `24px` (`gutter-lg`) page margins. All spacing follows a strict `8px` base rhythm (`4px` half-step for micro-adjustments).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface contrast** (`warm-cream` → `light-beige` → `soft-ivory`), `1px` `warm-border` (`#E5D5C5`) outlines, and **warm-tinted ambient shadows** (`rgba(86, 51, 35, 0.06)` to `0.10`) rather than heavy drop shadows. Never pair heavy shadows with thick borders, and never use backdrop blur or glassmorphism.

## Shapes

Corners are welcoming and refined: cards and modals use generous rounded corners (`lg` / `xl`), buttons and inputs use medium radii (`md`), and status badges or pills use `full`.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, athletic, and restrained. Hover states and button presses respond within `120ms`; card elevations and modal entrances decelerate smoothly over `220ms`. Nothing loops or bounces.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Encouraging, direct, and grounded in real fitness progress — e.g., *"Build your strongest self"* or *"6 months of full gym access"*, never hype-filled buzzwords like *"Elevate"* or *"Revolutionize"*.
- **Capitalisation:** Title Case for navigation items, plan names, and card headings; Sentence case for body copy, form labels, and helper text; Uppercase reserved for hero display statements and small status tags (`MOST POPULAR`).
- **Button & Action Labels:** Clear verb-object phrases (*"Join FitZone"*, *"Explore Memberships"*, *"Choose Half-Yearly Plan"*, *"Go to Dashboard"*).
- **Numbers & Currency:** Use `tabular-nums` for all INR (`₹999`, `₹4,999`, `₹8,999`) pricing, dates, and dashboard metrics.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
