import { useRef } from 'react'
import { gsap, MOTION_OK, SCRUB, useGSAP } from '@/lib/gsap'

/**
 * Pinned scroll story, played by the scrollbar:
 *   1. "Scattered": the headline lights up word by word while society chips float.
 *   2. The chips fly into the Monetunes mark in the middle.
 *   3. "Home": the second headline and the call to action appear.
 */
export function useStoryTimeline<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const mark = ref.current?.querySelector<HTMLElement>('[data-story="mark"]')
        if (!mark) return

        // Where each chip has to travel to land on the mark (recomputed on resize).
        const toMark = (axis: 'x' | 'y') => (_: number, chip: HTMLElement) =>
          axis === 'x'
            ? mark.offsetLeft + mark.offsetWidth / 2 - (chip.offsetLeft + chip.offsetWidth / 2)
            : mark.offsetTop + mark.offsetHeight / 2 - (chip.offsetTop + chip.offsetHeight / 2)

        gsap.set('[data-story="home"]', { autoAlpha: 0, y: 60 })
        gsap.set('[data-story="mark-inner"]', { scale: 0, autoAlpha: 0 })

        gsap
          .timeline({
            defaults: { ease: 'power2.inOut' },
            scrollTrigger: {
              trigger: ref.current,
              start: 'top top',
              end: '+=260%',
              pin: true,
              scrub: SCRUB,
              invalidateOnRefresh: true,
            },
          })
          .from('[data-story="chip"]', { autoAlpha: 0, scale: 0.6, stagger: 0.05, duration: 0.8 }, 0)
          .fromTo('[data-story="scattered"] [data-word]', { opacity: 0.14 }, { opacity: 1, stagger: 0.12, duration: 0.6, ease: 'none' }, 0.2)
          .from('[data-story="scattered-body"]', { autoAlpha: 0, y: 30, duration: 0.6 }, 1.2)
          .to('[data-story="scattered-block"]', { autoAlpha: 0, y: -80, duration: 0.8 }, 2.3)
          .to('[data-story="chip"]', { x: toMark('x'), y: toMark('y'), scale: 0.3, autoAlpha: 0, stagger: 0.03, duration: 1.2, ease: 'power3.in' }, 2.2)
          .to('[data-story="mark-inner"]', { scale: 1, autoAlpha: 1, duration: 0.8, ease: 'back.out(1.6)' }, 3.1)
          .to('[data-story="home"]', { autoAlpha: 1, y: 0, duration: 0.9 }, 3.5)
          .fromTo('[data-story="home"] [data-word]', { opacity: 0.14 }, { opacity: 1, stagger: 0.1, duration: 0.5, ease: 'none' }, 3.6)
          .to({}, { duration: 0.6 }) // a short hold before the pin releases
      })
    },
    { scope: ref },
  )

  return ref
}
