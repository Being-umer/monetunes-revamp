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

  record: 0.5,
  statement: 0.9,
  sideCards: 1.1,
  feedStart: 1.8,

  marquee: 1.2,
} as const
