import { useRef } from 'react'
import { gsap, MOTION_OK, SCRUB, useGSAP } from '@/lib/gsap'

/** The big record slowly rises and turns as the closing section scrolls into view. */
export function useRecordRise<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '[data-cta="record"]',
          { yPercent: 45, rotate: -60 },
          {
            yPercent: 0,
            rotate: 60,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom bottom', scrub: SCRUB },
          },
        )
      })
    },
    { scope: ref },
  )

  return ref
}
