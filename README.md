# Monetunes: hero section redesign

A redesigned hero for [monetunes.com](https://www.monetunes.com), built with **React 18, TypeScript, Vite, Tailwind CSS and Framer Motion**, the same stack as the production site.

The copy and brand (red, dark) are unchanged. The layout is new: a realistic product shot of a Monetunes record sliding out of its sleeve, next to a live feed of royalty matches.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
```

## Structure

```
src/
  assets/          brand marks and society logos (hashed by Vite)
  components/
    icons/         small SVG icon components
    ui/            Button, Container, GlassCard, CountUp, LiveDot, Logo, MenuToggle
    layout/header/ floating glass nav: desktop links, Use Cases dropdown, mobile menu
  config/site.ts   every link and nav item in one place
  hooks/           useScrolled, useMediaQuery, useClickOutside, useEscapeKey, useLockBodyScroll
  lib/             cn() class helper, shared motion presets
  modules/hero/
    Hero.tsx       assembles the section
    hero.content.ts  all hero copy
    hero.timeline.ts entrance timing for the whole sequence, in one place
    hooks/         useRoyaltySearch (search state), useRoyaltyFeed (live toasts)
    components/    headline, search, trust points, logo marquee
      vinyl-stage/ album sleeve, vinyl, live feed
  styles/          design tokens, base styles, vinyl textures, utilities
```

Every component is small and does one thing. Content, links and timings live in data files, so copy changes never touch markup.
