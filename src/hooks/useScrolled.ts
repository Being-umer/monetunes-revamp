import { useEffect, useState } from 'react'

/** True once the page has scrolled further than `threshold` pixels. */
export function useScrolled(threshold = 10): boolean {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > threshold)

    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [threshold])

  return isScrolled
}
