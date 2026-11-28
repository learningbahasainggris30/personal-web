---
name: Haris Bagoes
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#c2c6d6'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#8c909f'
  outline-variant: '#424754'
  surface-tint: '#adc6ff'
  primary: '#adc6ff'
  on-primary: '#002e6a'
  primary-container: '#4d8eff'
  on-primary-container: '#00285d'
  inverse-primary: '#005ac2'
  secondary: '#b7c8e1'
  on-secondary: '#213145'
  secondary-container: '#3a4a5f'
  on-secondary-container: '#a9bad3'
  tertiary: '#ffb786'
  on-tertiary: '#502400'
  tertiary-container: '#df7412'
  on-tertiary-container: '#461f00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#d3e4fe'
  secondary-fixed-dim: '#b7c8e1'
  on-secondary-fixed: '#0b1c30'
  on-secondary-fixed-variant: '#38485d'
  tertiary-fixed: '#ffdcc6'
  tertiary-fixed-dim: '#ffb786'
  on-tertiary-fixed: '#311400'
  on-tertiary-fixed-variant: '#723600'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.01em
  code:
    fontFamily: monospace
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  section-gap: 96px
---

## Brand & Style
The design system is engineered to project a professional, modern, and highly technical persona for a software engineer's portfolio. It balances the rigor of enterprise software with the approachability of a personal brand. 

The aesthetic sits at the intersection of **Corporate Modern** and **Minimalism**. It utilizes a systematic approach to hierarchy, focusing on clarity, precision, and "premium utility." Visual interest is generated through subtle depth—using frosted glass effects and soft shadows—rather than loud decorative elements. The goal is to evoke an emotional response of trust, technical competence, and meticulous attention to detail.

## Colors
The palette is built on a "Dual-Layered Professional" logic. 

**Dark Mode** (Default) uses a deep Navy-Slate foundation to reduce eye strain during technical reading while maintaining high contrast for code snippets and headings. The accent color provides a vibrant "terminal" glow that guides the user's eye to calls to action.

**Light Mode** flips the hierarchy into a clean, "paper-white" editorial feel. The surface colors shift to pure white to distinguish cards from the slightly off-white background, ensuring the elevation remains legible.

Borders should always be low-contrast, acting as a structural guide rather than a hard divider.

## Typography
This design system employs a two-font pairing strategy. **Plus Jakarta Sans** is used for headings and display text; its slightly wider proportions and geometric terminals feel optimistic and modern. **Inter** is used for all body text and UI labels to ensure maximum legibility and a systematic, developer-centric feel.

- **Scale:** Use tight line heights for large headings to create a "blocky," impactful look. For body copy, use a generous 1.6x line height to improve long-form readability.
- **Micro-copy:** Small labels and tags should use a slightly heavier weight (Semibold) to remain legible at smaller sizes.

## Layout & Spacing
The layout follows a **Fixed-Fluid Hybrid** model. Content is contained within a 1200px max-width container for readability on ultra-wide monitors, while using a 12-column fluid grid internally.

- **Vertical Rhythm:** Sections are separated by large 96px gaps to allow the portfolio projects to "breathe." 
- **Internal Padding:** Cards and containers should use a consistent 24px or 32px padding to maintain a premium, spacious feel.
- **Mobile:** On devices under 768px, margins shrink to 16px and the 12-column grid collapses to a single column.

## Elevation & Depth
The design uses **Tonal Layering** combined with **Ambient Shadows** to create a sophisticated sense of hierarchy without looking cluttered.

1.  **Level 0 (Background):** Solid color (Dark: #0F172A / Light: #F8FAFC).
2.  **Level 1 (Cards):** Surface color with a subtle 1px border and a soft, diffused shadow.
    - Shadow: `0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)`
3.  **Level 2 (Floating/Nav):** Uses glassmorphism (backdrop-filter: blur(12px)) to signify that it sits above the content.

Interactive elements (buttons/cards) should slightly lift on hover, increasing shadow depth and decreasing border transparency.

## Shapes
The shape language is defined by the **Rounded XL (12px)** standard. This radius is applied to cards, input fields, and main containers.

- **Pill Shapes:** Specialized for status indicators, tags, and primary action buttons to distinguish them from structural content containers.
- **Icons:** Should follow a "Soft Linear" style with rounded caps and joins to match the typography.

## Components

### Sticky Navbar
- **Style:** Glassmorphic background (80% opacity) with a subtle bottom border.
- **Behavior:** Becomes fixed to the top on scroll; height reduces slightly for a compact view.

### Cards
- **Construction:** 12px corner radius, 1px border (low-opacity), and soft shadow.
- **Interactions:** Subtle scale-up (1.02x) on hover with a tint shift on the border color.

### Timeline
- **Visuals:** A vertical 2px line in a muted neutral shade. Milestones are marked with an accent-colored dot.
- **Content:** Each milestone uses a "Surface" card for descriptions.

### Pill-Style Tags
- **Style:** Full-round (pill) corners. 
- **Color:** Subtle background tint of the accent color with high-contrast text.

### Buttons
- **Primary:** Solid accent color, white or dark-navy text, pill-shaped.
- **Secondary:** Ghost style (border only) or subtle grey background.

### Input Fields
- **Style:** 12px rounded corners, background matching the "Surface" color, with a 2px accent border appearing only on focus.