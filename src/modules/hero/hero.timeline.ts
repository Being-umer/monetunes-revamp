/**
 * When each part of the hero starts its entrance, in seconds after load.
 * Kept in one place so the whole sequence can be tuned together.
 */
export const HERO_TIMELINE = {
  badge: 0.1,
  headline: 0.2,
  headlineWordStagger: 0.08,
  subtitle: 0.5,
  search: 0.6,
  trustPoints: 0.7,
  demoPrompt: 0.8,

  sleeve: 0.3,
  vinylSlideOut: 0.9,
  sideCards: 1.5,
  feedStart: 1.9,

  marquee: 1.0,
} as const
