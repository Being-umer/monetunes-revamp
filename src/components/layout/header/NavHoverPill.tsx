import { motion } from 'framer-motion'

/**
 * Soft background behind the hovered nav item. All pills share one `layoutId`,
 * so Framer Motion slides a single pill from item to item.
 */
export function NavHoverPill() {
  return (
    <motion.span
      layoutId="nav-hover-pill"
      className="absolute inset-0 rounded-full bg-white/10"
      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
      aria-hidden
    />
  )
}
