import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

/**
 * Design tokens mirror the production site: every colour is an HSL triplet in a
 * CSS variable (see src/index.css), so Tailwind opacity modifiers like
 * `bg-brand/10` keep working.
 */
const token = (name: string) => `hsl(var(--${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', ...defaultTheme.fontFamily.sans],
        serif: ['"Instrument Serif"', ...defaultTheme.fontFamily.serif],
      },
      colors: {
        canvas: token('bg-canvas'),
        surface: {
          1: token('surface-1'),
          2: token('surface-2'),
          3: token('surface-3'),
          4: token('surface-4'),
        },
        fg: {
          primary: token('fg-primary'),
          secondary: token('fg-secondary'),
          muted: token('fg-muted'),
        },
        brand: {
          DEFAULT: token('accent-brand'),
          fg: token('accent-brand-fg'),
          press: token('accent-brand-press'),
        },
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        // The record turns slowly enough that its label text stays readable.
        'vinyl-spin': 'spin 9s linear infinite',
        orbit: 'spin 60s linear infinite',
        // Spins each orbiting chip backwards, so its logo stays upright.
        'orbit-counter': 'spin 60s linear infinite reverse',
      },
    },
  },
  plugins: [],
} satisfies Config
