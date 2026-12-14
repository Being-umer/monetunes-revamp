# Monetunes: homepage redesign

A redesigned homepage for [monetunes.com](https://www.monetunes.com), built with **React 18, TypeScript, Vite, Tailwind CSS, Framer Motion and GSAP (ScrollTrigger) with Lenis smooth scrolling**.

The copy and brand (red, dark) are Monetunes' own. The design is new: a centered hero with a spinning record between an example royalty statement and a live scan window, followed by a long page told through slow, scroll-driven animations.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
```

## The page, top to bottom

| Section | Scroll animation |
| --- | --- |
| Hero | Entrance on load; on scroll the copy lifts away, the record sinks and the cards drift apart |
| Manifesto | The statement lights up word by word as you scroll through it |
| Story (pinned) | Societies scattered around the screen fly into one Monetunes mark: "Every royalty, finally home." |
| How it works (pinned on desktop) | A red line draws across the three steps, lighting each one up |
| The deal | Terms rise in one after another |
| Speed of culture | Giant outlined text slides sideways while a large record turns |
| FAQ | Native accordion, rows rise in |
| Closing call to action | A giant record rises from the bottom edge |

All motion respects the OS "reduce motion" setting: pins, scrubs and smooth scrolling are switched off and the content simply stacks.

## Structure

```
src/
  assets/            brand marks and society logos (hashed by Vite)
  components/
    icons/           small SVG icon components
    ui/              Button, Container, SectionHeading, Eyebrow, SerifAccent, SplitWords, CountUp, …
    visuals/         the Monetunes record (Vinyl), reused across sections
    layout/          header (floating glass nav), footer, SmoothScroll (Lenis on GSAP's clock)
  config/site.ts     every link, nav item and footer column in one place
  hooks/             useReveal, useScrubWords, useScaleToFit, useMediaQuery, useScrolled, …
  lib/               gsap setup (plugins, scrub speed), cn() helper, Framer Motion presets
  modules/
    hero/            hero section: copy, entrance timeline, search, stage (statement, record, scan window)
    manifesto/       word-by-word statement
    story/           pinned "scattered to home" story
    how-it-works/    pinned three-step timeline
    deal/            pricing terms
    culture/         "speed of culture" section
    faq/             questions and answers
    closing-cta/     final call to action
  styles/            design tokens, base styles, vinyl textures, utilities
```

Every section is its own module: one component, one content file and, where it animates on scroll, one small hook holding its GSAP timeline. Copy changes never touch markup.
