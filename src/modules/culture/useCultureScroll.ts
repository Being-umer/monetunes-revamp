import { useRef } from 'react'
import { gsap, MOTION_OK, SCRUB, useGSAP } from '@/lib/gsap'

/** While the section crosses the screen, the giant outline text slides left and the record turns. */
export function useCultureScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: SCRUB },
          })
          .fromTo('[data-culture="ticker"]', { xPercent: 0 }, { xPercent: -35 }, 0)
          .fromTo('[data-culture="record"]', { rotate: -40, y: 80 }, { rotate: 220, y: -80 }, 0)
      })
    },
    { scope: ref },
  )

  return ref
}
