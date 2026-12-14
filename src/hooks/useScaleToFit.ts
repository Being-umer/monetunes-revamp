import { useEffect, useRef, useState } from 'react'

/**
 * Scale factor that fits a fixed-size design (e.g. 1120px wide) into its
 * container, never scaling up. Lets a detailed composition keep exact
 * proportions on every screen width.
 */
export function useScaleToFit<T extends HTMLElement>(designWidth: number) {
  const ref = useRef<T>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, entry.contentRect.width / designWidth))
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [designWidth])

  return { ref, scale }
}
