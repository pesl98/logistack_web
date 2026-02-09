# Component Specifications

All components are React Server Components by default unless noted as Client Components.
Tailwind classes reference the design tokens defined in `design-tokens.ts`.

---

## 1. Navigation Bar

**File**: `components/navigation/navbar.tsx`
**Type**: Client Component (requires scroll state + menu toggle)

### Structure

```
┌─────────────────────────────────────────────────────────────┐
│  ☰  LOGO          NAV LINKS                    🔍  LOG IN  │
└─────────────────────────────────────────────────────────────┘
```

### Specs

| Property         | Value                                              |
|------------------|----------------------------------------------------|
| Height           | `72px` (`h-18`)                                    |
| Background       | `white` — transitions to `gray-950` on scroll      |
| Position         | `fixed top-0 z-50 w-full`                          |
| Padding          | `px-5 md:px-10 xl:px-16`                           |
| Logo             | SVG, `h-8` on desktop, `h-6` on mobile             |
| Nav links        | `font-sans text-label-lg uppercase tracking-widest` |
| Link hover       | `text-accent` transition `duration-fast`            |
| Active indicator | `2px` bottom border in `accent`                     |

### Scroll Behavior

- After scrolling `50px`, background transitions to `gray-950` and text becomes `white`
- Transition uses `duration-slow ease-smooth`
- Logo switches to inverted variant

### Responsive

- **Desktop (lg+)**: Full horizontal nav links visible
- **Mobile/Tablet**: Hamburger menu icon, nav links hidden, triggers mega-menu

### Tailwind Example

```tsx
<header className="fixed top-0 z-50 w-full h-18 flex items-center justify-between
  px-5 md:px-10 xl:px-16 bg-white transition-colors duration-slow ease-smooth
  data-[scrolled=true]:bg-gray-950 data-[scrolled=true]:text-white">
  <div className="flex items-center gap-4">
    <button aria-label="Open menu" className="lg:hidden">
      <Menu className="w-6 h-6" />
    </button>
    <Logo />
  </div>
  <nav className="hidden lg:flex items-center gap-8">
    {links.map(link => (
      <a key={link.href} href={link.href}
         className="font-sans text-label-lg uppercase tracking-widest
                    hover:text-accent transition-colors duration-fast">
        {link.label}
      </a>
    ))}
  </nav>
  <div className="flex items-center gap-4">
    <button aria-label="Search"><Search className="w-5 h-5" /></button>
    <a href="/login" className="font-sans text-label-lg uppercase px-4 py-2
       border border-current rounded-button hover:bg-accent hover:border-accent
       hover:text-black transition-all duration-fast">
      Log In
    </a>
  </div>
</header>
```

---

## 2. Mega Menu

**File**: `components/navigation/mega-menu.tsx`
**Type**: Client Component

### Structure

```
┌──────────────────────────────────────────────────────────────────┐
│  ✕  LOGO        [ Search input________________________ ] LOG IN │
├──────────────┬──────────────────┬────────────────────────────────┤
│              │                  │                                │
│  Section 1   │  Featured Link   │  ┌──────────────────────┐     │
│    • Sub 1   │  The CEO Agenda  │  │     Featured Image    │     │
│    • Sub 2   │  Henderson Inst  │  │                      │     │
│              │  My Subscriptions│  └──────────────────────┘     │
│  Section 2   │                  │  Featured Insights            │
│    • Sub 1   │                  │  Description text...          │
│    • Sub 2   │                  │  [ VISIT PAGE → ]             │
│              │                  │                                │
│  Section 3   │                  │  Subcategory links             │
│              │                  │                                │
└──────────────┴──────────────────┴────────────────────────────────┘
```

### Specs

| Property           | Value                                           |
|--------------------|-------------------------------------------------|
| Background         | `white`                                         |
| Width              | `100vw`                                         |
| Max height         | `720px` with overflow scroll                    |
| Shadow             | `shadow-overlay`                                |
| Backdrop           | `bg-black/40` behind the menu                   |
| Columns            | 3-column grid: `1fr 1fr 1.5fr`                  |
| Section headers    | `font-sans text-heading-sm font-semibold`       |
| Section links      | `font-sans text-body-md text-text-secondary`    |
| Dividers           | `1px border-border-subtle` vertical             |
| Animation          | Fade in + slide down from `translateY(-8px)`, `duration-slow` |

### Search Input (within menu)

| Property         | Value                                              |
|------------------|----------------------------------------------------|
| Height           | `48px`                                             |
| Background       | `gray-50`                                          |
| Border           | `1px border-border-default`, `border-accent` on focus |
| Border radius    | `rounded-input` (8px)                              |
| Font             | `font-sans text-body-md`                           |
| Icon             | Search icon `w-5 h-5` left-aligned, `text-gray-500` |

### Featured Card (right column)

| Property         | Value                                              |
|------------------|----------------------------------------------------|
| Image            | `aspect-hero rounded-none`                         |
| Title            | `font-serif text-heading-lg`                       |
| Description      | `font-sans text-body-sm text-text-secondary`       |
| CTA button       | Green pill button (see Button component)           |
| Category links   | `text-body-sm underline` in 2-column grid          |

---

## 3. Hero Section

**File**: `components/sections/hero.tsx`
**Type**: Server Component

### Variants

#### A. Full-bleed Image Hero (About page style)

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ░░░░░░░░░░░░░░░░░░░░░░ BACKGROUND IMAGE ░░░░░░░░░░░░░░░  │
│  ░░░░                                                 ░░░  │
│  ░░░░    Page Title                                   ░░░  │
│  ░░░░    (display-xl, serif, white)                   ░░░  │
│  ░░░░                                                 ░░░  │
│  ░░░░    Description paragraph                        ░░░  │
│  ░░░░    (body-lg, white)                             ░░░  │
│  ░░░░                                                 ░░░  │
│  ░░░░    [ CTA BUTTON ]                               ░░░  │
│  ░░░░                                                 ░░░  │
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
└─────────────────────────────────────────────────────────────┘
```

| Property         | Value                                              |
|------------------|----------------------------------------------------|
| Height           | `min-h-[600px]` or `min-h-screen`                  |
| Image            | `object-cover` full bleed, Next.js `<Image priority>` |
| Overlay          | `bg-hero-overlay` gradient                         |
| Title            | `font-serif text-display-xl text-white max-w-3xl`  |
| Body             | `font-sans text-body-lg text-white/90 max-w-2xl`  |
| CTA              | Green pill button variant                          |
| Content position | Bottom-left aligned, `pb-24 px-16`                 |

#### B. Text-only Hero (Article listing style)

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  OVERLINE LABEL                                             │
│  Page Title Here                                            │
│  (display-lg, serif, black)                                 │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

| Property         | Value                                              |
|------------------|----------------------------------------------------|
| Background       | `white`                                            |
| Overline         | `text-label-md uppercase text-text-secondary`      |
| Title            | `font-serif text-display-lg text-black max-w-4xl`  |
| Padding          | `pt-32 pb-16 px-16` (accounts for fixed nav)       |

### Tailwind Example (Full-bleed)

```tsx
<section className="relative min-h-[600px] flex items-end">
  <Image src={image} alt="" fill className="object-cover" priority />
  <div className="absolute inset-0 bg-hero-overlay" />
  <div className="relative z-10 max-w-container mx-auto w-full
                  px-5 md:px-10 xl:px-16 pb-16 md:pb-24">
    <h1 className="font-serif text-display-xl text-white max-w-3xl mb-6">
      {title}
    </h1>
    <p className="font-sans text-body-lg text-white/90 max-w-2xl mb-8">
      {description}
    </p>
    <Button variant="accent">{cta}</Button>
  </div>
</section>
```

---

## 4. Sub-Navigation Bar

**File**: `components/navigation/sub-nav.tsx`
**Type**: Client Component (active state tracking)

### Structure

```
┌─────────────────────────────────────────────────────────────┐
│  ABOUT:  [OVERVIEW]  OUR PEOPLE  COMMITMENTS  IMPACT       │
└─────────────────────────────────────────────────────────────┘
```

### Specs

| Property         | Value                                              |
|------------------|----------------------------------------------------|
| Position         | `sticky top-18` (below main nav)                   |
| Height           | `48px`                                             |
| Background       | `gray-950/95 backdrop-blur-sm`                     |
| Text             | `text-label-lg uppercase text-white/70`            |
| Active text      | `text-white` with `border-b-2 border-accent`       |
| Hover            | `text-white/90`                                    |
| Prefix label     | `text-label-md text-white/50 mr-6`                 |
| Overflow mobile  | Horizontal scroll, no scrollbar                    |

---

## 5. Article Card

**File**: `components/cards/article-card.tsx`
**Type**: Server Component

### Variants

#### A. Standard Card (grid item)

```
┌────────────────────────┐
│                        │
│    ┌──────────────┐    │
│    │  CATEGORY    │    │
│    │              │    │
│    │  IMAGE       │    │
│    │  (3:2)       │    │
│    │              │    │
│    │──────────────│    │
│    │ ARTICLE · DATE    │
│    │ Article Title     │
│    │ Goes Here         │
│    └──────────────┘    │
│                        │
└────────────────────────┘
```

#### B. Featured Card (overlay text on image)

```
┌──────────────────────────────┐
│  ┌──────────────────┐        │
│  │ CATEGORY         │        │
│  │                  │        │
│  │                  │        │
│  │  IMAGE (4:5)     │        │
│  │                  │        │
│  │ ARTICLE · DATE   │        │
│  │ Title Goes       │        │
│  │ Here             │        │
│  └──────────────────┘        │
└──────────────────────────────┘
```

### Standard Card Specs

| Property         | Value                                              |
|------------------|----------------------------------------------------|
| Container        | `group` for hover interactions                     |
| Image container  | `aspect-card overflow-hidden`                      |
| Image            | `object-cover transition-transform duration-slow group-hover:scale-[1.03]` |
| Category badge   | See Badge component below                          |
| Badge position   | `absolute top-4 left-4` overlaying image           |
| Meta row         | `text-label-md uppercase text-text-secondary`      |
| Meta format      | `ARTICLE · SEPTEMBER 9, 2025`                      |
| Title            | `font-serif text-heading-lg text-text-primary mt-2`|
| Card background  | `bg-white`                                         |
| Content padding  | `pt-4`                                             |
| Hover            | Image scales, title gets `text-accent` transition  |

### Featured Card Specs

| Property         | Value                                              |
|------------------|----------------------------------------------------|
| Image            | `aspect-portrait` with `bg-card-overlay`           |
| Text position    | `absolute bottom-0 left-0 p-6`                    |
| Title color      | `text-white`                                       |
| Meta color       | `text-white/70`                                    |
| Badge position   | `absolute top-4 left-4`                            |

### Tailwind Example (Standard)

```tsx
<article className="group">
  <a href={href} className="block">
    <div className="relative aspect-card overflow-hidden">
      <Image src={image} alt={alt} fill
        className="object-cover transition-transform duration-slow
                   group-hover:scale-[1.03]" />
      <Badge className="absolute top-4 left-4">{category}</Badge>
    </div>
    <div className="pt-4">
      <span className="font-sans text-label-md uppercase text-text-secondary">
        {type} · {date}
      </span>
      <h3 className="font-serif text-heading-lg text-text-primary mt-2
                     group-hover:text-accent transition-colors duration-fast">
        {title}
      </h3>
    </div>
  </a>
</article>
```

---

## 6. Category Badge

**File**: `components/ui/badge.tsx`
**Type**: Server Component

### Variants

| Variant     | Background         | Text                    | Border          |
|-------------|--------------------|-------------------------|-----------------|
| `default`   | `accent`           | `black`                 | none            |
| `muted`     | `accent-muted`     | `accent-text`           | none            |
| `outline`   | `transparent`      | `text-primary`          | `border-default`|
| `dark`      | `gray-900`         | `white`                 | none            |

### Specs

| Property         | Value                                              |
|------------------|----------------------------------------------------|
| Padding          | `px-3 py-1.5`                                      |
| Border radius    | `rounded-badge` (pill)                             |
| Font             | `font-sans text-label-md uppercase`                |
| White-space      | `nowrap`                                           |
| Max width        | `max-w-[200px] truncate` on small screens          |

### Tailwind Example

```tsx
const badgeVariants = {
  default: 'bg-accent text-black',
  muted: 'bg-accent-muted text-accent-text',
  outline: 'bg-transparent text-text-primary border border-border-default',
  dark: 'bg-gray-900 text-white',
}

<span className={cn(
  'inline-flex items-center px-3 py-1.5 rounded-badge',
  'font-sans text-label-md uppercase whitespace-nowrap',
  badgeVariants[variant]
)}>
  {children}
</span>
```

---

## 7. Button

**File**: `components/ui/button.tsx`
**Type**: Server Component (or Client if onClick needed)

### Variants

| Variant     | Background     | Text       | Border          | Hover                          |
|-------------|----------------|------------|-----------------|--------------------------------|
| `accent`    | `accent`       | `black`    | none            | `bg-accent-hover`, lift `-1px` |
| `outline`   | `transparent`  | `current`  | `border-current`| `bg-accent border-accent text-black` |
| `ghost`     | `transparent`  | `current`  | none            | `bg-gray-100`                  |
| `dark`      | `gray-950`     | `white`    | none            | `bg-gray-800`                  |

### Specs

| Property         | Value                                              |
|------------------|----------------------------------------------------|
| Padding          | `px-6 py-3` (default), `px-8 py-4` (large)        |
| Border radius    | `rounded-button` (pill)                            |
| Font             | `font-sans text-label-lg uppercase tracking-widest`|
| Min width        | `min-w-[120px]`                                    |
| Icon gap         | `gap-2` when icon present                          |
| Arrow            | Right arrow `→` appended for CTA variant           |
| Transition       | `transition-all duration-fast`                     |
| Focus ring       | `focus-visible:ring-2 ring-accent ring-offset-2`   |

### Tailwind Example

```tsx
<button className={cn(
  'inline-flex items-center justify-center gap-2',
  'px-6 py-3 rounded-button min-w-[120px]',
  'font-sans text-label-lg uppercase tracking-widest',
  'transition-all duration-fast',
  'focus-visible:outline-none focus-visible:ring-2',
  'focus-visible:ring-accent focus-visible:ring-offset-2',
  'hover:-translate-y-px',
  variantClasses[variant],
)}>
  {children}
  {withArrow && <ArrowRight className="w-4 h-4" />}
</button>
```

---

## 8. Section Header

**File**: `components/ui/section-header.tsx`
**Type**: Server Component

### Structure

```
OVERLINE LABEL
Section Title Here
Optional description text that provides context.
```

### Specs

| Property         | Value                                              |
|------------------|----------------------------------------------------|
| Overline         | `font-sans text-label-md uppercase text-text-secondary mb-3` |
| Title            | `font-serif text-display-md text-text-primary mb-4`|
| Description      | `font-sans text-body-lg text-text-secondary max-w-2xl` |
| Container        | `mb-12`                                            |

---

## 9. Article Grid

**File**: `components/sections/article-grid.tsx`
**Type**: Server Component

### Specs

| Property         | Value                                              |
|------------------|----------------------------------------------------|
| Grid             | `grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8` |
| Featured layout  | First item spans 2 columns: `md:col-span-2`       |
| Scroll variant   | `flex overflow-x-auto gap-6 snap-x` for mobile    |
| Card min width   | `min-w-[280px]` in scroll variant                  |

---

## 10. Footer

**File**: `components/navigation/footer.tsx`
**Type**: Server Component

### Specs

| Property         | Value                                              |
|------------------|----------------------------------------------------|
| Background       | `gray-950`                                         |
| Text             | `text-white/70`                                    |
| Padding          | `py-20 px-16`                                      |
| Grid             | 4-column on desktop, stacked on mobile             |
| Column headers   | `font-sans text-heading-sm text-white mb-4`        |
| Links            | `font-sans text-body-sm text-white/60 hover:text-white` |
| Bottom bar       | `border-t border-white/10 pt-8 mt-12`             |
| Legal text       | `text-body-sm text-white/40`                       |
| Social icons     | `w-5 h-5 text-white/60 hover:text-accent`         |

---

## 11. Search Modal

**File**: `components/search/search-modal.tsx`
**Type**: Client Component

### Specs

| Property         | Value                                              |
|------------------|----------------------------------------------------|
| Trigger          | Search icon in navbar or `Cmd+K` / `Ctrl+K`       |
| Backdrop         | `bg-black/50 backdrop-blur-sm`                     |
| Container        | `max-w-2xl mx-auto mt-24 bg-white rounded-input shadow-overlay` |
| Input            | `h-14 text-body-lg px-6 border-none`              |
| Results          | `max-h-96 overflow-y-auto divide-y divide-border-subtle` |
| Result item      | `px-6 py-4 hover:bg-gray-50`                      |
| Animation        | Fade in `duration-base`, scale from `0.98`         |

---

## Component File Structure

```
components/
├── ui/
│   ├── badge.tsx
│   ├── button.tsx
│   ├── section-header.tsx
│   └── image.tsx          # Wrapper around next/image with aspect ratios
├── navigation/
│   ├── navbar.tsx
│   ├── mega-menu.tsx
│   ├── sub-nav.tsx
│   └── footer.tsx
├── cards/
│   ├── article-card.tsx
│   └── featured-card.tsx
├── sections/
│   ├── hero.tsx
│   └── article-grid.tsx
└── search/
    └── search-modal.tsx
```

---

## Utility: `cn()` helper

Use `clsx` + `tailwind-merge` for conditional class composition:

```tsx
// lib/utils.ts
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

### Dependencies

```json
{
  "dependencies": {
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0",
    "lucide-react": "^0.400.0"
  }
}
```
