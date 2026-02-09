import type { Config } from 'tailwindcss'

/**
 * Design tokens for the consulting website.
 * Import and spread into your tailwind.config.ts `theme.extend`.
 *
 * Usage:
 *   import { themeExtension } from './docs/design/design-tokens'
 *   export default { theme: { extend: themeExtension } } satisfies Config
 */

export const colors = {
  // Core neutrals
  black: '#0A0A0A',
  white: '#FFFFFF',
  gray: {
    50: '#F7F7F7',
    100: '#F0F0F0',
    200: '#E5E5E5',
    300: '#D4D4D4',
    400: '#A3A3A3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#2D2D2D',
    900: '#1E1E1E',
    950: '#171717',
  },

  // Accent — signature green
  accent: {
    DEFAULT: '#5FE26A',
    hover: '#4BCC56',
    muted: 'rgba(95, 226, 106, 0.10)',
    text: '#1B5E20',
  },

  // Semantic surface tokens
  surface: {
    DEFAULT: '#FFFFFF',
    raised: '#F7F7F7',
    overlay: 'rgba(10, 10, 10, 0.80)',
    'overlay-light': 'rgba(10, 10, 10, 0.60)',
  },

  // Semantic border tokens
  border: {
    DEFAULT: '#E5E5E5',
    subtle: '#F0F0F0',
  },

  // Semantic text tokens
  text: {
    primary: '#0A0A0A',
    secondary: '#525252',
    tertiary: '#737373',
    inverse: '#FFFFFF',
  },
} as const

export const fontFamily = {
  serif: ['var(--font-serif)', 'DM Serif Display', 'Georgia', 'serif'],
  sans: ['var(--font-sans)', 'DM Sans', 'system-ui', 'sans-serif'],
} as const

export const fontSize = {
  // Display — serif headlines
  'display-xl': [
    '4.5rem',
    { lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '400' },
  ],
  'display-lg': [
    '3.5rem',
    { lineHeight: '1.1', letterSpacing: '-0.015em', fontWeight: '400' },
  ],
  'display-md': [
    '2.5rem',
    { lineHeight: '1.15', letterSpacing: '-0.01em', fontWeight: '400' },
  ],

  // Heading — mixed
  'heading-lg': [
    '2rem',
    { lineHeight: '1.2', letterSpacing: '-0.005em', fontWeight: '400' },
  ],
  'heading-md': [
    '1.5rem',
    { lineHeight: '1.3', letterSpacing: '0', fontWeight: '500' },
  ],
  'heading-sm': [
    '1.125rem',
    { lineHeight: '1.4', letterSpacing: '0.01em', fontWeight: '600' },
  ],

  // Body
  'body-lg': [
    '1.125rem',
    { lineHeight: '1.7', letterSpacing: '0', fontWeight: '400' },
  ],
  'body-md': [
    '1rem',
    { lineHeight: '1.7', letterSpacing: '0', fontWeight: '400' },
  ],
  'body-sm': [
    '0.875rem',
    { lineHeight: '1.6', letterSpacing: '0.005em', fontWeight: '400' },
  ],

  // Labels — uppercase sans-serif
  'label-lg': [
    '0.875rem',
    { lineHeight: '1', letterSpacing: '0.06em', fontWeight: '600' },
  ],
  'label-md': [
    '0.6875rem',
    { lineHeight: '1', letterSpacing: '0.08em', fontWeight: '700' },
  ],
  'label-sm': [
    '0.625rem',
    { lineHeight: '1', letterSpacing: '0.1em', fontWeight: '600' },
  ],
} as const

export const spacing = {
  '4.5': '1.125rem', // 18px
  '13': '3.25rem',   // 52px
  '15': '3.75rem',   // 60px
  '18': '4.5rem',    // 72px — nav height
  '22': '5.5rem',    // 88px
  '26': '6.5rem',    // 104px
  '30': '7.5rem',    // 120px
} as const

export const maxWidth = {
  content: '768px',      // Long-form text
  container: '1280px',   // Standard container
  wide: '1440px',        // Wide container
} as const

export const screens = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1440px',
} as const

export const borderRadius = {
  pill: '9999px',
  card: '0px',       // Sharp corners — editorial aesthetic
  button: '9999px',  // Fully rounded CTA buttons
  badge: '9999px',   // Pill badges
  input: '8px',      // Form inputs
} as const

export const boxShadow = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
  md: '0 4px 12px rgba(0, 0, 0, 0.08)',
  lg: '0 12px 32px rgba(0, 0, 0, 0.12)',
  overlay: '0 24px 48px rgba(0, 0, 0, 0.2)',
} as const

export const transitionTimingFunction = {
  smooth: 'cubic-bezier(0.25, 0.1, 0, 1)',
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const

export const transitionDuration = {
  fast: '150ms',
  base: '250ms',
  slow: '400ms',
  xl: '600ms',
} as const

export const backgroundImage = {
  'hero-overlay':
    'linear-gradient(to top, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.3) 50%, transparent 100%)',
  'card-overlay':
    'linear-gradient(to top, rgba(10,10,10,0.7) 0%, transparent 60%)',
} as const

export const aspectRatio = {
  hero: '16 / 9',
  card: '3 / 2',
  portrait: '4 / 5',
} as const

export const height = {
  nav: '72px',
  'hero-min': '600px',
  'mega-menu-max': '720px',
} as const

// ─── Combined theme extension ────────────────────────────────────────

export const themeExtension = {
  colors,
  fontFamily,
  fontSize,
  spacing,
  maxWidth,
  screens,
  borderRadius,
  boxShadow,
  transitionTimingFunction,
  transitionDuration,
  backgroundImage,
  aspectRatio,
  height,
} as const

export default themeExtension
