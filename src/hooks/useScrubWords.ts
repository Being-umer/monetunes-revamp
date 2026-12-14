import { useRef } from 'react'
import { gsap, MOTION_OK, SCRUB, useGSAP } from '@/lib/gsap'

/**
 * Lights up the words of a <SplitWords> block one by one, tied to scroll
 * position: dim when the block enters, fully lit by the time it is mid-screen.
 */
export function useScrubWords<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '[data-word]',
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.08,
            scrollTrigger: { trigger: ref.current, start: 'top 82%', end: 'bottom 50%', scrub: SCRUB },
          },
        )
      })
    },
    { scope: ref },
  )

  return ref
}
