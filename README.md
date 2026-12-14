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

## Decisions

- **Motion:** Framer Motion runs the one-off entrances: a word-by-word headline reveal, the record sliding out of the sleeve, toasts stacking with layout animations, and a hover pill in the nav. Endless loops (record spin, logo marquee) are plain CSS, so the browser runs them without JavaScript on every frame.
- **Accessibility:** `MotionConfig reducedMotion="user"` plus `motion-reduce:` utilities respect the OS "reduce motion" setting. The menus close on Escape and on outside clicks, and the search has a live region for screen readers.
- **Responsive:** single column on mobile and tablet, two columns from `lg`. Grid columns use `minmax(0, 1fr)` so long content can never force horizontal scrolling.
- **Performance:** Inter is self-hosted (no Google Fonts request). `framer-motion` gets its own long-cached chunk. The vinyl, sleeve art and textures are CSS and SVG, not images. Image sizes are reserved to avoid layout shift.
- **Demo data:** the search is simulated and hands off to the live calculator. The amounts in the feed are labelled as examples.

## Quick question: per-page SEO on a Vite SPA

Every route is served the same `index.html`, so crawlers and link-preview bots, which mostly don't run JavaScript, only ever see the default tags. I'd keep react-helmet for per-page titles, descriptions, canonicals and Open Graph tags, and add a build-time pre-render step (for example `vite-react-ssg`, or a small Puppeteer script run after `vite build`). That step renders every route in the router, plus each Contentful slug, into its own `route/index.html` with those tags already in the `<head>`. CloudFront then serves that static file (a tiny CloudFront Function maps `/pricing` to `/pricing/index.html`), so bots get the right meta on the first byte while visitors still get the same SPA. The same route list generates `sitemap.xml`, and a Contentful publish webhook triggers a rebuild, with no move to Next.js needed.
