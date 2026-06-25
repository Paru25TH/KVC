---
name: KVC Educational Cooperation Portal
description: Rich media-focused presentation for international cooperation programs
colors:
  primary: "#2e3a87"
  accent: "#4f46e5"
  neutral-bg: "#f8fafc"
  neutral-ink: "#1e293b"
  neutral-border: "#e2e8f0"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "clamp(2rem, 5vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Geist Mono, Courier, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    letterSpacing: "0.05em"
rounded:
  sm: "4px"
  md: "8px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
  card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "24px"
---

# Design System: KVC Educational Cooperation Portal

## 1. Overview

**Creative North Star: "The Curator's Journal"**

This visual design system organizes rich educational media, certificates, and student reports into clean, structured grids with distinct, crisp borders around photos, bold typographic elements, and a balanced bilingual (Thai and English) layout. It rejects the over-complexity of SaaS dashboard cards, dark/neon gaming schemes, and unstyled institutional spreadsheets, opting instead for a professional, academic publishing feel.

**Key Characteristics:**
- Crisp borders around images and sections to define layout hierarchy.
- Symmetrical grid layouts optimized for photos and video playback.
- Clear bilingual text alignment with proportional heading hierarchy.
- Deep indigo colors conveying academic prestige and trustworthiness.

## 2. Colors

The color palette uses deep, prestigious indigo for authority, supported by vibrant indigo accents, Slate neutral text, and an off-white background to ensure high readability and contrast.

### Primary
- **Prestige Indigo** (#2e3a87): Used for major headers, primary branding blocks, navigation bars, and primary buttons.

### Secondary
- **Vibrant Indigo** (#4f46e5): Used for highlight states, hover transitions, and active indicators.

### Neutral
- **Off-White BG** (#f8fafc): The default page background to provide a clean, glare-free canvas.
- **Slate Ink** (#1e293b): Body text color to ensure rich contrast against the off-white background.
- **Slate Border** (#e2e8f0): Thin borders to structure layouts, grid panels, and image frames.
- **Pure White** (#ffffff): Background color for grid panels, cards, and dialogue boxes.

### Named Rules
**The Rarity Rule.** The primary Prestige Indigo and Vibrant Indigo accents should cover no more than 15% of the screen. Layout structure is driven by borders and whitespace, preserving color for focus.

## 3. Typography

**Display Font:** Geist, Arial, sans-serif
**Body Font:** Geist, Arial, sans-serif
**Label/Mono Font:** Geist Mono, Courier, monospace

### Hierarchy
- **Display** (Bold (700), clamp(2rem, 5vw, 3.5rem), 1.15): Used for main page headers (h1) and country hero banners.
- **Headline** (Semi-Bold (600), 1.5rem, 1.25): Used for sections (h2) and country names.
- **Title** (Medium (500), 1.25rem, 1.3): Used for cards and sub-section headers (h3).
- **Body** (Regular (400), 1rem, 1.6): Used for descriptive prose, student reports, and general text. Body text blocks are capped at 70ch max length.
- **Label** (Medium (500), 0.875rem, letter-spacing 0.05em): Used for dates, metadata, country tags, and buttons.

### Named Rules
**The Balanced Bilingual Rule.** Headings featuring both Thai and English should stack the languages vertically, with the English subtitle utilizing a smaller font size and slightly lighter contrast (Slate-500) than the Thai title.

## 4. Elevation

The system is flat and layered. Visual depth is achieved through thin borders, subtle background tints, and container cards on the off-white canvas, avoiding deep, heavy shadows.

### Named Rules
**The Flat Canvas Rule.** Shadows are forbidden at rest. A subtle shadow (0 4px 12px rgba(0,0,0,0.05)) is permitted exclusively on cards and buttons during hover states to indicate interactiveness.

## 5. Components

### Buttons
- **Shape:** Slightly rounded corners (8px)
- **Primary:** Prestige Indigo (#2e3a87) background, Pure White text, padding (10px 20px).
- **Hover / Focus:** Transitions smoothly to Vibrant Indigo (#4f46e5) background.

### Cards / Containers
- **Corner Style:** Slightly rounded corners (8px)
- **Background:** Pure White (#ffffff)
- **Border:** Thin solid Slate Border (1px solid #e2e8f0)
- **Internal Padding:** Large (24px) spacing

### Video Players & Photo Galleries
- **Border:** Thick crisp Slate Border (2px solid #e2e8f0) around the frame.
- **Corner Style:** Slightly rounded (8px) to match cards.
- **Caption Bar:** Placed directly below the media with a Slate BG (#f8fafc) and a thin top border.

## 6. Do's and Don'ts

### Do:
- **Do** wrap photo thumbnails and video frames in a distinct 2px Slate border (#e2e8f0) to maintain "The Curator's Journal" style.
- **Do** align Thai and English text elements vertically with clear, clean styling hierarchy.
- **Do** ensure all text contrast meets WCAG AA standards (minimum 4.5:1 ratio).

### Don't:
- **Don't** use generic SaaS templates with dense metrics, complex dashboard cards, or tech kickers.
- **Don't** use dark, cyberpunk, or neon-gaming styling (no purple gradients or black glowing elements).
- **Don't** use flat, boring institutional styles like plain, unstyled HTML tables or long, dense text blocks without grid structures.
- **Don't** apply heavy drop shadows or side-stripe colored borders to components.
