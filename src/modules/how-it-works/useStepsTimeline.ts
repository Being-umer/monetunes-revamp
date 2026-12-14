import { useRef } from 'react'
import { gsap, MOTION_OK, SCRUB, useGSAP } from '@/lib/gsap'

const ACTIVE_DOT = {
  backgroundColor: 'hsl(351 78% 47%)',
  borderColor: 'hsla(0, 0%, 100%, 0)',
  boxShadow: '0 0 40px hsl(351 78% 47% / 0.6)',
}

/**
 * Desktop: the section pins, a red line draws across the three steps and each
 * step lights up as the line reaches it. Smaller screens: steps simply rise in.
 */
export function useStepsTimeline<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useGSAP(
    () => {
      const steps = gsap.utils.toArray<HTMLElement>('[data-step]', ref.current)
      const mm = gsap.matchMedia()

      mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: ref.current, start: 'top top', end: '+=180%', pin: true, scrub: SCRUB },
        })

        timeline.from('[data-steps="line"]', { scaleX: 0, ease: 'none', duration: 3 }, 0)
        steps.forEach((step, index) => {
          timeline
            .from(step, { autoAlpha: 0.25, y: 50, duration: 0.6, ease: 'power2.out' }, index + 0.05)
            .to(step.querySelector('[data-step-dot]'), { ...ACTIVE_DOT, duration: 0.4 }, index + 0.25)
        })
        timeline.to({}, { duration: 0.5 })
      })

      mm.add(`(max-width: 1023px) and ${MOTION_OK}`, () => {
        steps.forEach((step) => {
          gsap.from(step, {
            y: 50,
            autoAlpha: 0,
            duration: 1.4,
            ease: 'expo.out',
            scrollTrigger: { trigger: step, start: 'top 88%', once: true },
          })
        })
      })
    },
    { scope: ref },
  )

  return ref
}
