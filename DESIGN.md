---
name: Sarthiii
description: A scroll through the mountains, from amber sunset to moonlight.
colors:
  accent: "#ffd398"
  paper: "#08131f"
  surface: "#101e2d"
  accent-soft: "#293849"
  ink: "#fff9ef"
  muted: "#d2dbe0"
  line: "#f3e8d837"
typography:
  display:
    fontFamily: "'Instrument Serif', Georgia, serif"
    fontSize: "clamp(4.75rem, min(8.3vw, 14svh), 8rem)"
    fontWeight: 400
    lineHeight: 0.97
    letterSpacing: "-.025em"
  headline:
    fontFamily: "'Instrument Serif', Georgia, serif"
    fontSize: "clamp(3.25rem, 5.8vw, 5.75rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-.025em"
  title:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 2.1vw, 1.7rem)"
    fontWeight: 560
    lineHeight: 1.2
    letterSpacing: "-.03em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: ".68rem"
    fontWeight: 650
    letterSpacing: ".07em"
  action:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: ".91rem"
    fontWeight: 650
rounded:
  card: "14px"
  pill: "100px"
  circle: "50%"
spacing:
  stack: "8px"
  grid: "16px"
  gutter: "clamp(24px, 8vw, 145px)"
  section: "clamp(70px, 9vw, 120px)"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.paper}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "9px 20px"
  button-outline-hover:
    backgroundColor: "{colors.accent-soft}"
  navigation:
    textColor: "{colors.ink}"
  navigation-hover:
    textColor: "{colors.accent}"
  waypoint:
    size: "44px"
  project-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    textColor: "{colors.ink}"
  project-tag:
    textColor: "{colors.muted}"
    padding: "5px 8px"
---

# Design System: Sarthiii

## Overview

**Creative North Star: "A scroll through the mountains"**

A traveler’s orange scarf catches the wind above an ink-blue forest. The light changes as the reader scrolls, but the horizon holds steady across the paintings.

Soft serif lettering sits directly on the shaded scenery. Fine trail marks guide the eye; solid surfaces give detailed project illustrations room to read.

**Key Characteristics:**
- A continuous, full-bleed landscape
- Amber emphasis against cool shadows
- Quiet, independently timed wind and weather

## Colors

### Primary
- **Sunset amber** marks actions, italic emphasis, selected waypoints and keyboard focus.

### Neutral
- **Night paper** anchors the page and footer. **Forest blue** backs cards; **slate** fills hovered outlines.
- **Ivory ink** carries titles and links, **mist** carries supporting copy, and **translucent linen** divides rows.

## Typography

Instrument Serif regular sets balanced display and section headings. Use its true italic for the warm phrase. Manrope carries project titles, prose, controls and uppercase project types and dates. Keep prose narrow (43–47ch in the main desktop text blocks). At 760px and below, display type scales to `clamp(3.4rem, 14.6vw, 5.4rem)` before compact overrides.

## Layout

Center content within 1200px. Give major scenes at least 100svh on desktop. Services split evenly; experience splits 40:60 with a sticky introduction. Both stack at 1000px. At 760px, use 6vw gutters, a 68px header instead of 88px, single-column project grids and content-height middle sections. At 420px, dates stack above roles.

## Elevation & Depth

**The Shared Horizon Rule.** Keep the scarf and ripples registered to the 2400 × 1500 summit crop, including during zoom and rotation. Match the landscape anchor (66% 49%; 68% 50% at aspect ratios up to 4:5). Shade behind text with gradients. Shadows help tiny marks and navigation stand out; cards stay flat.

**Art provenance:** All seven WebPs in `public/assets/journey/` are original NumPy/Pillow landscape renders authored for this site, not stock. `sunset.webp`, `woods.webp`, `moon.webp` and `berlin.webp` set the scenes. `pine.webp`, `mist.webp` and `summit.webp` are alpha-separated layers.

## Shapes

Pill booking links and circular waypoints contrast with square tags and thin, ruled lists. Clip project art to the card’s rounded frame. Use fine, round-ended SVG strokes for controls.

## Components

- **Booking links:** Amber fills turn ivory on hover. The header outline gains an amber border and slate fill. Press moves down 1px; state transitions take 120ms ease-out. Keyboard focus uses a 2px amber outline offset 4px.
- **Navigation:** The fixed header darkens after 40px of scroll. Waypoints use 5px dots inside 44px targets, ring the current stop and reveal names on hover or focus. At 760px and below, hide the rail and use the menu.
- **Projects and experience:** Set technical illustrations on twilight blue with steel-blue faces, cool fine strokes and amber moving parts. Keep the SVG background transparent and separate illustration from copy with a hairline. Card bodies use 22px 24px padding, reduced to 16px on phones. Keep status text beside its dot. The experience disclosure rotates its plus 45° when open.
- **Landscape:** Derive crossfades and camera travel from actual section positions, including after gallery expansion. Pause freezes ambient CSS and canvas motion, not scrolling. Stop the weather loop in hidden tabs; space draws at least 32ms apart and cap the canvas at 1440 × 1000 and 2× density.

## Do's and Don'ts

- **Do** keep direct anchors, keyboard access and a readable no-script path.
- **Do** honor reduced motion with discrete scene changes, static weather, instant scrolling and no camera transforms or ambient loops. Hide the redundant pause control.
- **Don't** make readers wait for an animation or timed redirect to reach the work.
- **Don't** move the scarf independently of the summit crop.
