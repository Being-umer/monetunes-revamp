import { useRef } from 'react'
import { gsap, MOTION_OK, SCRUB, useGSAP } from '@/lib/gsap'

/**
 * Desktop: the section pins and the six terms come in one by one as you scroll,
 * so the deal is read slowly instead of flying past. Smaller screens: each term rises in.
 */
export function useDealTimeline<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useGSAP(
    () => {
      const tiles = gsap.utils.toArray<HTMLElement>('[data-deal-tile]', ref.current)
      const mm = gsap.matchMedia()

      mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: ref.current, start: 'top top', end: '+=220%', pin: true, scrub: SCRUB },
        })

        tiles.forEach((tile, index) => {
          timeline.from(
            tile,
            { autoAlpha: 0, y: 90, scale: 0.94, filter: 'blur(8px)', duration: 1, ease: 'power3.out' },
            index * 0.7,
          )
        })
        timeline.to({}, { duration: 0.8 }) // hold on the full grid before the pin releases
      })

      mm.add(`(max-width: 1023px) and ${MOTION_OK}`, () => {
        tiles.forEach((tile) => {
          gsap.from(tile, {
            y: 60,
            autoAlpha: 0,
            duration: 1.6,
            ease: 'expo.out',
            scrollTrigger: { trigger: tile, start: 'top 90%', once: true },
          })
        })
      })
    },
    { scope: ref },
  )

  return ref
}
