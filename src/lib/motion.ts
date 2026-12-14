import type { MotionProps } from 'framer-motion'

/** Fast start, long soft landing. The site's signature easing curve. */
export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

/** Fade in while rising a few pixels. Spread onto any motion element. */
export function fadeUp(delay = 0, distance = 16): MotionProps {
  return {
    initial: { opacity: 0, y: distance },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE_OUT_EXPO, delay },
  }
}

/** Plain opacity fade. */
export function fadeIn(delay = 0): MotionProps {
  return {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.8, ease: 'easeOut', delay },
  }
}
