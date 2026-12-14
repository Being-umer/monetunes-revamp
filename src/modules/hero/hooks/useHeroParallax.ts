import { useRef } from 'react'
import { gsap, MOTION_OK, SCRUB, useGSAP } from '@/lib/gsap'

/**
 * Slow scroll-out for the hero: as the page scrolls, the copy lifts and fades,
 * the record sinks and the two cards drift apart. Targets [data-parallax] layers.
 */
export function useHeroParallax<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: SCRUB },
          })
          .to('[data-parallax="copy"]', { y: -140, opacity: 0 }, 0)
          .to('[data-parallax="record"]', { y: 160, scale: 1.08 }, 0)
          .to('[data-parallax="left"]', { x: -140, y: -70, rotate: -8 }, 0)
          .to('[data-parallax="right"]', { x: 140, y: -100, rotate: 8 }, 0)
      })
    },
    { scope: ref },
  )

  return ref
}
