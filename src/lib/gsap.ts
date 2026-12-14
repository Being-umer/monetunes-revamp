import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * How many seconds scrubbed animations trail behind the scrollbar.
 * Higher feels slower and smoother; this is what gives the page its "slow" feel.
 */
export const SCRUB = 1.4

/** Only animate for visitors who haven't asked their OS for reduced motion. */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

export { gsap, ScrollTrigger, useGSAP }
