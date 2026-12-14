import { useRef } from 'react'
import { gsap, MOTION_OK, SCRUB, useGSAP } from '@/lib/gsap'

const TILE_ENTER = { autoAlpha: 0, y: 90, scale: 0.94, filter: 'blur(8px)', duration: 1, ease: 'power3.out' }

/** The details inside one tile: numbers count up, bars fill, months light up, rows slide in. */
function tileDetails(tile: HTMLElement) {
  const timeline = gsap.timeline()

  tile.querySelectorAll<HTMLElement>('[data-count]').forEach((number) => {
    timeline.from(number, { textContent: 0, snap: { textContent: 1 }, duration: 0.9, ease: 'power2.out' }, 0)
  })

  const fills = tile.querySelectorAll('[data-deal-fill]')
  if (fills.length) timeline.from(fills, { scaleX: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15 }, 0.1)

  const months = tile.querySelectorAll('[data-deal-month]')
  if (months.length) timeline.from(months, { scaleY: 0.2, opacity: 0.2, duration: 0.3, stagger: 0.05 }, 0.1)

  const rows = tile.querySelectorAll('[data-deal-row]')
  if (rows.length) timeline.from(rows, { x: -16, autoAlpha: 0, duration: 0.5, stagger: 0.2 }, 0.1)

  return timeline
}

/**
 * Desktop: the section pins and the terms come in one by one as you scroll,
 * each one playing its little detail animation. Smaller screens: tiles rise in.
 */
export function useDealTimeline<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useGSAP(
    () => {
      const tiles = gsap.utils.toArray<HTMLElement>('[data-deal-tile]', ref.current)
      const mm = gsap.matchMedia()

      mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: ref.current, start: 'top top', end: '+=260%', pin: true, scrub: SCRUB },
        })

        tiles.forEach((tile, index) => {
          const at = index * 0.8
          timeline.from(tile, TILE_ENTER, at).add(tileDetails(tile), at + 0.4)
        })
        timeline.to({}, { duration: 0.8 }) // hold on the full grid before the pin releases
      })

      mm.add(`(max-width: 1023px) and ${MOTION_OK}`, () => {
        tiles.forEach((tile) => {
          gsap
            .timeline({ scrollTrigger: { trigger: tile, start: 'top 88%', once: true } })
            .from(tile, { ...TILE_ENTER, duration: 1.4, ease: 'expo.out' })
            .add(tileDetails(tile), 0.3)
        })
      })
    },
    { scope: ref },
  )

  return ref
}
