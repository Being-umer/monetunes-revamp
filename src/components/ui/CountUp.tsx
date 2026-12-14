import { useEffect } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import { EASE_OUT_EXPO } from '@/lib/motion'

interface CountUpProps {
  to: number
  prefix?: string
  delay?: number
  duration?: number
}

/**
 * Counts from 0 up to `to`. The number lives in a motion value, so the text
 * updates every frame without re-rendering the React component.
 */
export function CountUp({ to, prefix = '', delay = 0, duration = 1.8 }: CountUpProps) {
  const value = useMotionValue(0)
  const text = useTransform(value, (latest) => `${prefix}${Math.round(latest).toLocaleString('en-US')}`)

  useEffect(() => {
    const controls = animate(value, to, { duration, delay, ease: EASE_OUT_EXPO })
    return () => controls.stop()
  }, [value, to, duration, delay])

  return <motion.span className="tabular-nums">{text}</motion.span>
}
