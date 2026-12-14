import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useMediaQuery } from '@/hooks'
import { gsap, ScrollTrigger } from '@/lib/gsap'

/** The most one wheel or trackpad event may scroll, in px. Stops a hard flick from racing past whole sections. */
const MAX_WHEEL_DELTA = 60

/**
 * Smooth, weighted wheel scrolling (Lenis) running on GSAP's clock,
 * so scroll-linked animations and the scroll position never drift apart.
 * Skipped entirely for visitors who prefer reduced motion.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  // Always open at the top: the hero and pinned stories are meant to be played from the start.
  useEffect(() => {
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return

    const lenis = new Lenis({
      lerp: 0.06, // lower = heavier, slower glide
      smoothWheel: true,
      wheelMultiplier: 0.6, // each wheel step travels 60% of the browser's default distance
      virtualScroll: (data) => {
        data.deltaY = gsap.utils.clamp(-MAX_WHEEL_DELTA, MAX_WHEEL_DELTA, data.deltaY)
        return true
      },
    })
    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [prefersReducedMotion])

  return <>{children}</>
}
