import { useRef } from 'react'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'

/**
 * Slowly fades and lifts every `[data-reveal]` element inside the returned ref
 * as it scrolls into view. `data-reveal="0.2"` adds a delay in seconds.
 *
 *   const ref = useReveal<HTMLElement>()
 *   <section ref={ref}><h2 data-reveal>…</h2><p data-reveal="0.15">…</p></section>
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        ref.current?.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
          gsap.from(element, {
            y: 56,
            opacity: 0,
            filter: 'blur(6px)',
            duration: 1.6,
            ease: 'expo.out',
            delay: Number(element.dataset.reveal) || 0,
            scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          })
        })
      })
    },
    { scope: ref },
  )

  return ref
}
