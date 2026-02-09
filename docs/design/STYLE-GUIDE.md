# Style Guide

Design system for a professional consulting website inspired by BCG's digital presence.
Built for **Next.js + Tailwind CSS**.

---

## Design Philosophy

**Authoritative minimalism with strategic vibrancy.** The visual language communicates
intellectual rigor through restrained typography and generous whitespace, punctuated by
a single high-energy accent color that signals action and forward momentum.

### Core Principles

1. **Content supremacy** — Every design decision serves readability and content hierarchy
2. **Controlled contrast** — Monochromatic foundations with a single electric accent
3. **Editorial confidence** — Magazine-quality layouts that treat business content as worthy of beautiful presentation
4. **Purposeful whitespace** — Breathing room signals authority and selectiveness

---

## Typography

### Type Scale

The system uses a **dual-typeface strategy**: a refined serif for editorial authority
in headlines, and a clean geometric sans-serif for navigational clarity and body text.

| Token              | Font Family         | Weight     | Size   | Line Height | Letter Spacing | Usage                        |
|--------------------|---------------------|------------|--------|-------------|----------------|------------------------------|
| `display-xl`       | DM Serif Display    | 400        | 72px   | 1.05        | -0.02em        | Hero headings                |
| `display-lg`       | DM Serif Display    | 400        | 56px   | 1.1         | -0.015em       | Page titles                  |
| `display-md`       | DM Serif Display    | 400        | 40px   | 1.15        | -0.01em        | Section headings             |
| `heading-lg`       | DM Serif Display    | 400        | 32px   | 1.2         | -0.005em       | Card titles, subheadings     |
| `heading-md`       | DM Sans             | 500        | 24px   | 1.3         | 0              | Subsection headings          |
| `heading-sm`       | DM Sans             | 600        | 18px   | 1.4         | 0.01em         | Small headings               |
| `body-lg`          | DM Sans             | 400        | 18px   | 1.7         | 0              | Lead paragraphs, hero body   |
| `body-md`          | DM Sans             | 400        | 16px   | 1.7         | 0              | Body text                    |
| `body-sm`          | DM Sans             | 400        | 14px   | 1.6         | 0.005em        | Captions, metadata           |
| `label-lg`         | DM Sans             | 600        | 14px   | 1           | 0.06em         | Navigation items             |
| `label-md`         | DM Sans             | 700        | 11px   | 1           | 0.08em         | Category badges, overlines   |
| `label-sm`         | DM Sans             | 600        | 10px   | 1           | 0.1em          | Micro labels                 |

### Font Loading Strategy

```tsx
// app/layout.tsx
import { DM_Serif_Display, DM_Sans } from 'next/font/google'

const serif = DM_Serif_Display({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

const sans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})
```

### Typographic Rules

- **Headlines** always use the serif typeface. Never bold — the serif form carries enough weight at regular (400).
- **Body text** always uses sans-serif. Maintain 65-75 character line lengths for readability.
- **Labels and navigation** use sans-serif in uppercase with generous letter-spacing.
- **Article metadata** (dates, types) uses `label-md` in uppercase, separated by a mid-dot or pipe.
- **No underlines** on links by default. Use color shifts and subtle weight changes on hover.

---

## Color System

### Core Palette

The palette is deliberately restrained — a near-monochrome foundation that gives the
accent color maximum visual authority.

| Token               | Value       | Usage                                            |
|---------------------|-------------|--------------------------------------------------|
| `black`             | `#0A0A0A`   | Primary text, dark backgrounds                   |
| `white`             | `#FFFFFF`   | Page background, inverse text                    |
| `gray-950`          | `#171717`   | Deep backgrounds (nav, footer)                   |
| `gray-900`          | `#1E1E1E`   | Dark surface elements                            |
| `gray-800`          | `#2D2D2D`   | Dark cards, overlays                             |
| `gray-700`          | `#404040`   | Secondary text on dark                           |
| `gray-600`          | `#525252`   | Muted text                                       |
| `gray-500`          | `#737373`   | Placeholder text, disabled                       |
| `gray-400`          | `#A3A3A3`   | Borders, dividers                                |
| `gray-300`          | `#D4D4D4`   | Subtle borders on light                          |
| `gray-200`          | `#E5E5E5`   | Background tint, hover states                    |
| `gray-100`          | `#F0F0F0`   | Light surface, card backgrounds                  |
| `gray-50`           | `#F7F7F7`   | Page background alternative                      |

### Accent Color

| Token               | Value       | Usage                                            |
|---------------------|-------------|--------------------------------------------------|
| `accent`            | `#5FE26A`   | Primary CTA buttons, active states               |
| `accent-hover`      | `#4BCC56`   | Button hover                                     |
| `accent-muted`      | `#5FE26A1A` | Badge backgrounds (10% opacity)                  |
| `accent-text`       | `#1B5E20`   | Text on accent-muted backgrounds                 |

### Semantic Colors

| Token               | Value       | Usage                                            |
|---------------------|-------------|--------------------------------------------------|
| `surface`           | `#FFFFFF`   | Default page background                          |
| `surface-raised`    | `#F7F7F7`   | Slightly elevated surface                        |
| `surface-overlay`   | `#0A0A0ACC` | Image overlays (80% opacity black)               |
| `surface-overlay-light` | `#0A0A0A99` | Lighter overlay (60% opacity)                |
| `border-default`    | `#E5E5E5`   | Default borders                                  |
| `border-subtle`     | `#F0F0F0`   | Subtle separators                                |
| `text-primary`      | `#0A0A0A`   | Primary text on light                            |
| `text-secondary`    | `#525252`   | Secondary/muted text                             |
| `text-tertiary`     | `#737373`   | Tertiary/disabled text                           |
| `text-inverse`      | `#FFFFFF`   | Text on dark backgrounds                         |

### Color Usage Rules

- **Never** use the accent green for large surface areas. It's reserved for interactive elements and small badges.
- Dark overlays on hero images use `surface-overlay` — always test that white text achieves WCAG AA contrast (4.5:1 minimum).
- Category badges use `accent-muted` background with `accent-text` for text, OR solid `accent` background with `black` text.
- Links on light backgrounds use `text-primary` with underline on hover. Links on dark use `text-inverse`.

---

## Spacing & Layout

### Spacing Scale

Based on a 4px grid with an 8px baseline.

| Token    | Value  | Usage                                      |
|----------|--------|--------------------------------------------|
| `0`      | 0      | —                                          |
| `px`     | 1px    | Fine borders                               |
| `0.5`    | 2px    | Micro adjustments                          |
| `1`      | 4px    | Tight internal padding                     |
| `1.5`    | 6px    | Badge vertical padding                     |
| `2`      | 8px    | Tight gaps, small padding                  |
| `3`      | 12px   | Badge horizontal padding, tight margins    |
| `4`      | 16px   | Default padding, card internal spacing     |
| `5`      | 20px   | Medium gaps                                |
| `6`      | 24px   | Section internal padding                   |
| `8`      | 32px   | Card padding, medium section gaps          |
| `10`     | 40px   | Large gaps                                 |
| `12`     | 48px   | Section padding vertical                   |
| `16`     | 64px   | Large section gaps                         |
| `20`     | 80px   | Page section vertical spacing              |
| `24`     | 96px   | Hero vertical padding                      |
| `32`     | 128px  | Major section dividers                     |

### Grid System

| Breakpoint | Columns | Gutter | Container Max Width | Side Margin |
|------------|---------|--------|---------------------|-------------|
| Mobile     | 4       | 16px   | 100%                | 20px        |
| Tablet     | 8       | 24px   | 100%                | 40px        |
| Desktop    | 12      | 32px   | 1280px              | 64px        |
| Wide       | 12      | 32px   | 1440px              | auto        |

### Layout Patterns

- **Content width**: Max `768px` for long-form article text
- **Card grids**: 4-column on desktop, 2-column on tablet, 1-column on mobile
- **Hero sections**: Full viewport width, minimum `600px` height on desktop
- **Navigation height**: `72px` fixed
- **Mega-menu**: Full viewport width, max `720px` height

---

## Elevation & Depth

### Shadow Scale

| Token           | Value                                       | Usage                    |
|-----------------|---------------------------------------------|--------------------------|
| `shadow-sm`     | `0 1px 2px rgba(0,0,0,0.05)`               | Subtle card lift         |
| `shadow-md`     | `0 4px 12px rgba(0,0,0,0.08)`              | Cards on hover           |
| `shadow-lg`     | `0 12px 32px rgba(0,0,0,0.12)`             | Floating menus, modals   |
| `shadow-overlay`| `0 24px 48px rgba(0,0,0,0.2)`              | Mega-menu backdrop       |

### Overlay Rules

- Hero images always use a gradient overlay: `linear-gradient(to top, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.3) 50%, transparent 100%)`
- Card images may use a subtle bottom gradient for text readability
- The mega-menu uses a full-page backdrop of `rgba(0,0,0,0.4)` behind it

---

## Motion & Transitions

### Timing Functions

| Token          | Value                           | Usage                         |
|----------------|---------------------------------|-------------------------------|
| `ease-smooth`  | `cubic-bezier(0.25, 0.1, 0, 1)`| Default UI transitions        |
| `ease-spring`  | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Bouncy micro-interactions|
| `ease-out`     | `cubic-bezier(0, 0, 0.2, 1)`   | Enter animations              |
| `ease-in`      | `cubic-bezier(0.4, 0, 1, 1)`   | Exit animations               |

### Duration Scale

| Token          | Value   | Usage                              |
|----------------|---------|------------------------------------|
| `duration-fast`| `150ms` | Hover states, color changes        |
| `duration-base`| `250ms` | Standard transitions               |
| `duration-slow`| `400ms` | Layout shifts, menu open/close     |
| `duration-xl`  | `600ms` | Page-level entrance animations     |

### Animation Patterns

- **Button hover**: Background color transition `duration-fast`, slight `translateY(-1px)` lift
- **Card hover**: Shadow elevation `duration-base`, image scale `1.0 → 1.03` over `duration-slow`
- **Mega-menu open**: Fade + slide down `duration-slow` with `ease-smooth`
- **Page entrance**: Content fades up with staggered delays (`0ms`, `100ms`, `200ms`) using `duration-xl`
- **Category badges**: No motion — they are static identity elements

---

## Iconography

- Use **Lucide React** icons (already tree-shakeable, consistent 24px grid)
- Icon stroke width: `1.5px` (matches the lightweight editorial feel)
- Navigation icons: `24px`
- Inline icons: `16px` or `20px`
- Icons inherit text color — never independently colored except the accent green for active states

---

## Image Treatment

### Aspect Ratios

| Context          | Ratio   | Notes                              |
|------------------|---------|------------------------------------|
| Hero             | 16:9    | Full-bleed, min-height `600px`     |
| Article card     | 3:2     | Standard landscape                 |
| Featured card    | 4:5     | Portrait for emphasis              |
| Thumbnail        | 1:1     | Square for compact layouts         |

### Image Rules

- All images use `object-fit: cover` and `object-position: center`
- Use Next.js `<Image>` component with `priority` on above-fold images
- Apply subtle `brightness(0.95)` filter on card images to maintain consistency across varied photography
- On hover, cards scale the image `1.03x` with `overflow: hidden` on the container
- Hero images always have a dark gradient overlay for text contrast

---

## Accessibility

- All text meets **WCAG AA** contrast ratios (4.5:1 for body, 3:1 for large text)
- Focus states use a `2px` accent-colored ring with `2px` offset
- Skip-to-content link as first focusable element
- All interactive elements have minimum `44px` touch targets
- Reduced motion: respect `prefers-reduced-motion` by disabling transforms and using opacity-only transitions
- Semantic HTML: `<nav>`, `<main>`, `<article>`, `<section>` with appropriate ARIA labels
